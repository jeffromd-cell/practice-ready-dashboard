# Practice Ready

**BETA VERSION FOR PROOF OF CONCEPT**

Seven pages: an executive dashboard, process, career pathways, recruitment data, barriers, best practices and resources.

**All residents, students, outreach counts, outcome figures and goals are invented, and site names are generic.** Do not commit real data or personal information.

## Run it

Open `index.html` in a browser. There is nothing to install.

## The entry form

Entries are saved in that browser's local storage. Other people and other devices do not see them. Shared entry needs a database and sign-in, chosen by the organization's IT team; `runtime.js` is where that would connect.

## Mock dates

The dashboard treats December 31, 2031 as today and covers the classes of 2028 to 2031. Both are fixed in `index.html` and need changing before real use.

## Files

- `index.html`: all seven pages, calculations, charts and form
- `runtime.js`: data loading, saving and redraws
- `sample-data.js`: all the invented data the pages read
- `sample-residents.csv`, `sample-outreach.csv`: the dashboard's rows as spreadsheets
- `d3.min.js`: D3 v7, ISC license (`d3-LICENSE.txt`)
