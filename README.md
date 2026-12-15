# Supplement Claim Check for DatoCMS

A field add-on for single-line and multi-line text. It reads the field while an editor types and points out two
things that cause trouble in dietary supplement copy:

1. **Wording that reads like a disease claim**, such as "prevents the flu" or "treats arthritis", plus phrases like
   "clinically proven" and "FDA approved".
2. **A missing FDA disclaimer.** It looks for both sentences from 21 CFR 101.93(c), in the singular or plural form.

![The add-on under a product description](https://raw.githubusercontent.com/biomixa/datocms-plugin-supplement-claim-check/main/docs/preview.png)

## Background

In the US a supplement page may describe how a nutrient relates to normal structure or function ("calcium builds
strong bones") but may not claim to diagnose, treat, cure or prevent a disease (21 CFR 101.93(g)). The line is easy to
cross by accident, often in a headline written in a hurry. Catching the word in the editor is cheaper than catching it
after the page is live.

## Setup

1. Install the plugin from **Configuration > Plugins**.
2. Open a model, edit a Single-line string or Multiple-paragraph text field, and go to **Presentation**.
3. Add **Supplement claim check** under field add-ons.

There are no settings. The plugin asks for no permissions, sends nothing over the network and never changes the field.

## What it cannot do

It is an English word list with short explanations, not a legal review. It will flag innocent uses ("a birthday
treat") and it will miss claims made without any listed word. Structured text fields are not supported. Treat a clean
result as "nothing obvious", and ask someone qualified before you print a label.

## Development

```bash
npm install
npm test        # node --test
npm run build   # esbuild -> dist/
```

The word lists and the disclaimer check are in `src/check.js` and have no dependencies, so you can reuse them in a
build script. Written with the help of an AI coding assistant. MIT license.

From BIOMIXA in Irvine, California. We sell one supplement ourselves, and wrote about
[third-party testing](https://biomixa.com/blogs/news/third-party-testing) for people who want to check the product as
well as the copy.
