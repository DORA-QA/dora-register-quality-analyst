# SPDX-License-Identifier: EUPL-1.2
"""Words agree with numbers: « 1 ligne », « 3 lignes », never « 3 ligne(s) »."""

import re
import string

import pytest

from contracts.messages import TEXT_FIELDS, fill, load_texts

LANGUAGES = ("fr", "en")


def test_french_puts_zero_and_one_in_the_singular() -> None:
    template = "{n:ligne|lignes} {n:!reste|restent}"
    assert fill(template, "fr", n=0) == "0 ligne reste"
    assert fill(template, "fr", n=1) == "1 ligne reste"
    assert fill(template, "fr", n=2) == "2 lignes restent"
    assert fill("{n:ligne|lignes}", "fr", n="1 234") == "1 234 lignes"


def test_english_puts_only_one_in_the_singular() -> None:
    assert fill("{n:row|rows}", "en", n=0) == "0 rows"
    assert fill("{n:row|rows}", "en", n=1) == "1 row"
    assert fill("{n:!is|are} empty", "en", n=4) == "are empty"


def test_plain_parameters_are_unchanged() -> None:
    assert fill("{a} et {b}", "fr", a="x", b=2) == "x et 2"
    # A parameter may be called like an argument of fill itself (PKG-010: template).
    assert fill("{template}", "fr", template="B_01.01") == "B_01.01"


def _formatted_texts(language: str):
    texts = load_texts(language)
    for code, entry in texts["messages"].items():
        for field in TEXT_FIELDS:
            if field != "expert_advice" and entry.get(field):  # advice is not formatted
                yield f"messages/{code}/{field}", entry[field]
    for section in ("overview", "fragments", "steps", "checks"):
        for key, value in texts.get(section, {}).items():
            yield f"{section}/{key}", value


@pytest.mark.parametrize("language", LANGUAGES)
def test_every_text_agrees_with_one_and_with_several(language: str) -> None:
    for where, template in _formatted_texts(language):
        fields = {f for _, f, _, _ in string.Formatter().parse(template) if f}
        for number in (1, 3):
            text = fill(template, language, **dict.fromkeys(fields, number))
            assert "(s)" not in text and "(ies)" not in text, where
            assert "|" not in text, where
            if "{{" not in template:  # literal braces are written {{ }} (rs:{LEI}.IND)
                assert "{" not in text, where


@pytest.mark.parametrize("language", LANGUAGES)
def test_agreement_forms_have_a_singular_and_a_plural(language: str) -> None:
    for where, template in _formatted_texts(language):
        for _, field, spec, _ in string.Formatter().parse(template):
            if field and spec:
                assert spec.lstrip("!").count("|") == 1, where


def test_french_uses_a_non_breaking_space_before_double_punctuation() -> None:
    for where, template in _formatted_texts("fr"):
        assert not re.search(r" [:;?!]", template), where
        assert "« " not in template and " »" not in template, where


def test_english_never_uses_french_quotes() -> None:
    texts = load_texts("en")
    for code, entry in texts["messages"].items():
        for field in TEXT_FIELDS:
            assert "«" not in (entry.get(field) or ""), f"messages/{code}/{field}"
    for section in ("overview", "fragments", "steps", "checks", "references"):
        for key, value in texts.get(section, {}).items():
            assert "«" not in value, f"{section}/{key}"
