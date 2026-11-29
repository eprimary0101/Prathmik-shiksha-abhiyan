# Prathmik Shiksha Abhiyan — NGO website

A responsive, bilingual (English/Hindi) static website for Prathmik Shiksha Abhiyan.

## Preview locally
Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Pages / sections
- Home / mission
- About the NGO
- Program areas
- Impact
- Milaap donation campaign
- Volunteer interest form
- Contact details

## Before public launch — important edits
1. Confirm the official NGO email address. The current email in the contact and volunteer form is a placeholder: `hello@prathmikshikshaabhiyan.org`.
2. Replace the sample classroom photos with approved photographs from your own activities. Obtain appropriate consent before publishing identifiable photos of children.
3. Confirm the phone number and Milaap campaign link.
4. Add verified legal/registration details, address, governing team, and audited reports only after checking the exact information.
5. The volunteer form currently prepares an email in the visitor's email app. It does not store submissions in a database. For a real online form, connect a backend or trusted form service.
6. This is a static front-end. Online donation payments are handled by the linked Milaap campaign, not collected by this website.

## Hosting
The repository can be published with GitHub Pages: in GitHub open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The site will be available at the Pages URL shown by GitHub after deployment.
