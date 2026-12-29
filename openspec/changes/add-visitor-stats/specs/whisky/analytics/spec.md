# Spec Delta

## Purpose

Lets the site owner see how visitors find the live whisky app and where they come from.

## ADDED Requirements

### Requirement: Live visits are counted without cookies
The app SHALL report visits on `whisky.jasonbstanding.com` to the owner's GoatCounter site, and MUST NOT set analytics cookies.

#### Scenario: Visit to the live app
- **WHEN** a visitor loads `https://whisky.jasonbstanding.com/`
- **THEN** the visit appears in the GoatCounter dashboard and no analytics cookie is set

### Requirement: Local visits are not counted
The app MUST NOT count visits to the dev server or a local production preview.

#### Scenario: Local preview
- **WHEN** the app is loaded from `localhost`
- **THEN** no visit is reported
