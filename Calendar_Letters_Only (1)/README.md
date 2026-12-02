# George Eliot Calendar — Letters links only

This is a complete, runnable calendar package. It keeps the existing calendar colors, grid, heading, and search layout. Matched `Letters volume:page` references are displayed as clickable source titles. Cross references remain their original plain-text `Cross volume:page` citations, with no Cross hyperlinks or extra source-link list.

## Run in VS Code / Windows

1. Extract the ZIP into a new folder named `Calendar_Letters_Only`. Open that folder in VS Code. `index.html` and `data.csv` should be immediately inside it; there is no extra nested calendar folder.
2. Open Terminal → New Terminal. Make sure the terminal is inside the folder containing `index.html`.
3. Run:

   ```powershell
   py -m http.server 8000
   ```

   If `py` is unavailable, use `python -m http.server 8000`.
4. Open http://localhost:8000/ in your browser.
5. Press Ctrl+C in the terminal to stop the server.

Do not open index.html by double-clicking it: the browser needs HTTP to load the CSV. No npm install, database, backend, or build step is required. JavaScript libraries are included locally. Internet access is needed to open archive links.

## Use the calendar

Hover over a colored date to read the event. Click a colored date (or focus it and press Enter) to display its events in the results panel. Click a linked letter title to open its archive page in a new tab; the browser controls tab/window behavior.

Enter a name, phrase, or original citation in Search and click Search or press Enter. Search uses the original event wording and the linked source titles. All entered words must appear. Clearing Search and searching again displays all dated events. The original search-highlight colors remain in use.

Cross citations, including their volume/page numbers and punctuation, remain plain text. Unmatched Letters citations also remain plain text. Original citations for linked letters are available in the link's hover title, together with the source date and matching note.

## Included data and limitations

`data.csv` contains the calendar's 2,506 dated events. It includes 265 Letters citation occurrences: 261 linked references and four unchanged references (`Letters 2:345`, `Letters 2:394`, `Letters 3:99`, `Letters 3:345`). Counts refer to citations, not unique letters or URLs. Some references have more than one linked source.

Five links use the supporting sources from the last review, following the instruction to leave only the remaining four unresolved. These five are not all exact citation/date/quotation matches:

- Letters 2:25: the July 2, 1860 letter supports the July 1 return home.
- Letters 2:367: the November 14, 1863 letter supports the upholstery subject and explicitly cites Cross II:367; the calendar citation label and quoted wording differ.
- Letters 2:52: the May 26, 1868 letter confirms departure but not the entire itinerary.
- Letters 9:21: the exact quotation appears in a July 24, 1871 letter, whereas the calendar event is February 11.
- Letters 3:387: a diary record in the Complete Letters dataset supports the April 9, 1880 marriage decision. Its title identifies it as a diary, not correspondence.

Each of these five has the evidence qualification in its hover title and CSV metadata. Other reviewed links retain their review evidence in the CSV. The calendar event dates and citation text are not rewritten to conceal differences.

The earlier all-citations audit also included incomplete-date events. This dated calendar package uses the existing 2,506-row calendar dataset; it does not invent dates or add incomplete-date events to day cells. All 275 Cross citation occurrences in this dated dataset are retained unchanged. Complete letter transcriptions and unrelated source datasets are not redistributed in this package.

## Files and how it works

- `index.html`: page, search box, results panel, and library/script loading.
- `bootstrap.css`: existing calendar colors and presentation, unchanged from the supplied calendar package.
- `bootstrap.min.js`: existing tooltip support.
- `calendermap.js`: D3 calendar drawing, date tooltips, and search coloring. Both date views and search read the same data.csv.
- `letter-links.js`: safely renders event text and replaces only mapped Letters references with title hyperlinks. It never matches or links Cross references.
- `data.csv`: dates, original events, and row-specific title/URL mappings.
- `vendor/jquery-1.10.2.js` and `vendor/d3.v3.min.js`: local copies of the same library versions used by the existing calendar.
- `LICENSE.txt`: existing project license.
- `README.md`: this guide.

Letter URLs and titles are external data, not hard-coded into HTML or JavaScript. `Event` stores the original citation text. `SourceLinks` is a JSON object keyed by a normalized citation. For example, `Letters 1:19` uses the key `letters1:19`. Its value is an array of source objects containing `url`, `title`, `letterDate`, `method`, and `note`. More than one source can be provided for a citation. Cross keys are ignored even if accidentally added.

The renderer uses text nodes and permits only HTTPS links on georgeeliotarchive.org. Links use target="_blank" and rel="noopener noreferrer". No guessed URL is generated for a missing citation.

## Update the data

Edit data.csv using a CSV-aware editor. Keep the headers `Date,Year,Month,Day,Weekday,Event,SourceLinks`. Use YYYY-MM-DD for a complete event date. Keep original citation text in Event and enter the corresponding source URL and title in SourceLinks. Save valid CSV and valid JSON inside that column. CSV editors handle the required doubled quotes; avoid editing quoted cells without preserving CSV escaping.

No JavaScript change is needed to add a new event or change a title/URL. Refresh the page after saving the CSV. Invalid/missing mappings leave the citation as plain text. Removing a source entry removes its hyperlink. The calendar's current year range is 1818–1880; events outside this range require a change to the year range in calendermap.js.

## GitHub Pages and Omeka

Upload the extracted `Calendar_Letters_Only` folder, including vendor and data.csv, into your repository. Do not upload only the ZIP. With GitHub Pages publishing main → /(root), the expected address for your repository is:

https://hobbangmatt.github.io/AI4Humanities-team2/Calendar_Letters_Only/index.html

This is the expected address after you upload and deploy this folder; this package has not been uploaded to your repository automatically. Open the deployed URL first to confirm it works.

In the Omeka Simple Pages editor, use HTML/source mode and insert:

```html
<iframe
  src="https://hobbangmatt.github.io/AI4Humanities-team2/Calendar_Letters_Only/index.html"
  title="George Eliot Chronology Calendar"
  width="100%"
  height="900"
  style="display:block; width:100%; border:0;">
</iframe>
```

Save Changes and preview the page. Keep the test page's publication setting as instructed by the archive team. If you choose another folder name, change the iframe URL to match it exactly. A GitHub repository URL or raw CSV URL is not the iframe destination.

## Troubleshooting

If events do not load, run the server from the folder containing index.html and data.csv. If a deployed page is missing, check the folder spelling and GitHub Pages deployment. Refresh with Ctrl+F5 after replacing files. If Omeka removes the iframe on save, ask the site's administrator to review its allowed HTML configuration.

No live GitHub or Omeka content is modified by this ZIP. Archive destination availability has not been individually verified.

## Verification

Automated DOM checks loaded all local assets, rendered 63 calendar years, exercised search and date clicks, verified 261 linked citation occurrences (263 title links), preserved all 275 Cross occurrences, and left the four unresolved Letters citations unchanged. The supplied stylesheet is byte-for-byte unchanged. A full browser visual check could not be completed in the build environment.
