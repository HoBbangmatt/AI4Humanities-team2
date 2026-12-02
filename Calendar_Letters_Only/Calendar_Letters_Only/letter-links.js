/* Only Letters citations become hyperlinks. Cross citations are never selected.
   Data and titles come from data.csv; no letter results are hard-coded here. */
(function () {
  'use strict';
  function key(value) {
    return String(value).toLowerCase().replace(/\s+/g, '').replace(/[–—]/g, '-');
  }
  function sources(row) {
    try {
      var value = JSON.parse(row.SourceLinks || '{}');
      return value && !Array.isArray(value) && typeof value === 'object' ? value : {};
    } catch (error) { return {}; }
  }
  function linksFor(citation, row) {
    var links = sources(row)[key(citation)] || [];
    if (!Array.isArray(links)) return [];
    return links.filter(function (link) {
      if (!link || typeof link.title !== 'string' || !link.title.trim()) return false;
      try {
        var url = new URL(link.url);
        return url.protocol === 'https:' && url.hostname === 'georgeeliotarchive.org';
      } catch (error) { return false; }
    });
  }
  window.appendCitationText = function (parent, row) {
    var text = String(row.Event || ''), start = 0, match;
    // Include abbreviated ranges, doubled dashes, and additional pages in one citation.
    var pattern = /\bLetters\s*(\d+)\s*:\s*(\d+)(?:\s*[-–—]+\s*\d+)?(?:(?:\s*,\s*|\s+and\s+)\d+(?:\s*[-–—]+\s*\d+)?)*/gi;
    while ((match = pattern.exec(text)) !== null) {
      parent.appendChild(document.createTextNode(text.slice(start, match.index)));
      var links = linksFor(match[0], row);
      if (!links.length) parent.appendChild(document.createTextNode(match[0]));
      links.forEach(function (link, index) {
        if (index) parent.appendChild(document.createTextNode(' / '));
        var anchor = document.createElement('a');
        anchor.textContent = link.title;
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.dataset.citation = match[0];
        anchor.dataset.citationStart = String(match.index);
        anchor.title = match[0] + ' | Source date: ' + (link.letterDate || 'not specified') +
          ' | ' + (link.method || '') + (link.note ? ' | ' + link.note : '');
        parent.appendChild(anchor);
      });
      start = pattern.lastIndex;
    }
    parent.appendChild(document.createTextNode(text.slice(start)));
  };
  window.letterEventHTML = function (row) {
    var wrapper = document.createElement('div');
    var date = document.createElement('strong');
    date.textContent = row.Date + (row.Weekday ? ' (' + row.Weekday + ')' : '') + ': ';
    wrapper.appendChild(date);
    appendCitationText(wrapper, row);
    return wrapper.innerHTML;
  };
  window.letterSearchText = function (row) {
    var value = String(row.Event || '');
    var mapping = sources(row);
    Object.keys(mapping).forEach(function (citation) {
      if (!/^letters/.test(citation)) return;
      linksFor(citation, row).forEach(function (link) { value += ' ' + link.title; });
    });
    return value;
  };
  window.showCitationResults = function (rows, title) {
    var panel = document.getElementById('citation-results');
    panel.textContent = '';
    var heading = document.createElement('h2');
    heading.textContent = title + ' (' + rows.length + ')';
    panel.appendChild(heading);
    if (!rows.length) {
      var empty = document.createElement('p');
      empty.textContent = 'No matching events.';
      panel.appendChild(empty);
    }
    rows.forEach(function (row) {
      var paragraph = document.createElement('p');
      var date = document.createElement('strong');
      date.textContent = row.Date + ': ';
      paragraph.appendChild(date);
      appendCitationText(paragraph, row);
      panel.appendChild(paragraph);
    });
  };
  window.attachCitationDates = function (rows) {
    var byDate = {};
    rows.forEach(function (row) { (byDate[row.Date] || (byDate[row.Date] = [])).push(row); });
    rect.filter(function (date) { return !!byDate[date]; })
      .style('cursor', 'pointer').attr('tabindex', 0).attr('role', 'button')
      .attr('aria-label', function (date) { return 'View events for ' + date; })
      .on('click.citations', function (date) { showCitationResults(byDate[date], 'Events for ' + date); })
      .on('keydown.citations', function (date) {
        if (d3.event.key === 'Enter' || d3.event.key === ' ') {
          d3.event.preventDefault();
          showCitationResults(byDate[date], 'Events for ' + date);
        }
      });
  };
  document.getElementById('myInput').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') searchCalendar();
  });
}());
