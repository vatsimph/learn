# RPLL - Manila - Ninoy Aquino International Airport

<div class="metar-widget" data-icao="RPLL">
<style>
.metar-widget {
  margin: 1rem 0;
}
.metar-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--md-default-fg-color--lightest);
  border-left: 4px solid var(--md-primary-fg-color, #4051b5);
  border-radius: 4px;
  background: var(--md-code-bg-color);
}
.metar-raw {
  font-family: var(--md-code-font, monospace);
  font-size: 0.75rem;
  line-height: 1.7;
  color: var(--md-default-fg-color);
  white-space: pre-wrap;
  letter-spacing: 0.02em;
}
.metar-loading {
  font-size: 0.75rem;
  color: var(--md-default-fg-color--light);
  letter-spacing: 0.04em;
  padding: 0.25rem 0;
}
</style>

<div class="metar-loading" id="metar-loading-RPLL">Fetching METAR...</div>
<div class="metar-card" id="metar-card-RPLL" style="display:none;"></div>
</div>


## General
The Ninoy Aquino International Airport has 2 Runways, 4 passenger terminals, 2 general aviation areas, 1 military airbase, 1 maintenance hangar, and 1 presidential ramp.

- Terminal 1 - International and Cargo Terminal
- Terminal 2 - Domestic Flights
- Terminal 3 - International and Domestic Flights
- Terminal 4/5 - Currently under construction

The airport caters passenger and cargo flights, as well as general and military aviation.

## Charts
<div class="chart-picker" data-icao="RPLL"></div>

## Frequency List
<table>
  <thead>
    <tr>
      <th style="text-align:center">Designator</th>
      <th style="text-align:center">Callsign</th>
      <th style="text-align:center">Frequency</th>
      <th style="text-align:center">Remarks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align:center"><strong>RPLL_ATIS</strong></td>
      <td style="text-align:center"></td>
      <td style="text-align:center">126.400</td>
      <td style="text-align:center">Every hour</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_DEL</strong></td>
      <td style="text-align:center">Clearance Delivery</td>
      <td style="text-align:center">125.100</td>
      <td style="text-align:center">DCL [RPLL]</td>
    </tr>
        <tr>
      <td style="text-align:center"><strong>RPLL_P_GND</strong></td>
      <td style="text-align:center">Manila Planner</td>
      <td style="text-align:center">122.000</td>
      <td style="text-align:center">Event's only</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_1_RMP</strong></td>
      <td style="text-align:center">Apron Control One</td>
      <td style="text-align:center">121.700</td>
      <td style="text-align:center">Terminal 1</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_2_RMP</strong></td>
      <td style="text-align:center">Apron Control Two</td>
      <td style="text-align:center">128.800</td>
      <td style="text-align:center">Terminal 2</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_3_RMP</strong></td>
      <td style="text-align:center">Apron Control Three</td>
      <td style="text-align:center">121.350</td>
      <td style="text-align:center">Terminal 3</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_G_RMP</strong></td>
      <td style="text-align:center">Apron Control GenAv</td>
      <td style="text-align:center">123.250</td>
      <td style="text-align:center">GenAv</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_GND</strong></td>
      <td style="text-align:center">Manila Ground</td>
      <td style="text-align:center">121.800</td>
      <td style="text-align:center"></td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_TWR</strong></td>
      <td style="text-align:center">Manila Tower</td>
      <td style="text-align:center">118.100</td>
      <td style="text-align:center"></td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_F_APP</strong></td>
      <td style="text-align:center">Manila Finals/Departure</td>
      <td style="text-align:center">124.400</td>
      <td style="text-align:center">1500ft - FL150</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_S_APP</strong></td>
      <td rowspan="3" style="text-align:center">Manila Approach</td>
      <td style="text-align:center">127.700</td>
      <td rowspan="3" style="text-align:center">8000ft - FL150</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_N_APP</strong></td>
      <td style="text-align:center">119.900</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPLL_APP</strong></td>
      <td style="text-align:center">124.800</td>
    </tr>
  </tbody>
</table>

## Runways

<div markdown="1">
Manila currently only has 2 runways that intersect each other.

### Hours of Operation

| Days          | RWY 13/31                    | RWY 06/24                    |
|:-------------:|:----------------------------:|:----------------------------:|
| MON, THU, FRI | H24                          | 0000Z – 2200Z, 2220Z – 2359Z |
| TUE, SAT      | 0000Z – 1500Z, 1900Z – 2359Z | 0000Z – 2200Z, 2220Z – 2359Z |
| WED, SUN      | H24                          | 0000Z – 1630Z, 2130Z – 2359Z |
</div>

<div class="rwy-schedule">
<style>
.rwy-schedule {
  margin: 1rem 0 1.5rem;
  padding: 0.9rem 1rem 1rem;
  border: 1px solid var(--md-default-fg-color--lightest);
  border-left: 4px solid var(--md-primary-fg-color);
  border-radius: 4px;
  background: var(--md-code-bg-color);
  color: var(--md-default-fg-color);
  font-size: 0.8rem;
}
.rwy-schedule * { box-sizing: border-box; }

.rwy-schedule .rs-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 0.75rem;
  padding-bottom: 0.6rem;
  border-bottom: 1px solid var(--md-default-fg-color--lightest);
}
.rwy-schedule .rs-title {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--md-default-fg-color--light);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.rwy-schedule .rs-subtitle {
  font-size: 0.65rem;
  color: var(--md-default-fg-color--light);
  margin-top: 2px;
  letter-spacing: 0.04em;
}
.rwy-schedule .rs-clock {
  font-family: var(--md-code-font, monospace);
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--md-default-fg-color);
  letter-spacing: 0.04em;
  text-align: right;
}
.rwy-schedule .rs-clock-label {
  font-size: 0.6rem;
  color: var(--md-default-fg-color--light);
  text-align: right;
  margin-top: 2px;
  letter-spacing: 0.06em;
}

.rwy-schedule .rs-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 0.75rem;
}
.rwy-schedule .rs-legend-item {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.7rem;
  color: var(--md-default-fg-color--light);
}
.rwy-schedule .rs-legend-box {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}
.rwy-schedule .rs-legend-line {
  width: 12px;
  height: 2px;
  background: #e53935;
  border-radius: 1px;
}

.rwy-schedule .rs-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 0.75rem;
  align-items: center;
  margin-bottom: 0.6rem;
}
.rwy-schedule .rs-rwy-name {
  font-family: var(--md-code-font, monospace);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--md-default-fg-color);
}
.rwy-schedule .rs-rwy-type {
  font-size: 0.65rem;
  color: var(--md-default-fg-color--light);
  margin-top: 2px;
}

.rwy-schedule .rs-bar-wrap {
  position: relative;
  height: 32px;
  border-radius: 4px;
}
.rwy-schedule .rs-bar-bg {
  position: absolute;
  inset: 0;
  background: var(--md-default-bg-color);
  border: 1px solid var(--md-default-fg-color--lightest);
  border-radius: 4px;
}
.rwy-schedule .rs-bar-active {
  position: absolute;
  top: 0;
  bottom: 0;
  background: var(--md-primary-fg-color);
  border-radius: 3px;
}
.rwy-schedule .rs-bar-label {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--md-code-font, monospace);
  font-size: 0.62rem;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  pointer-events: none;
  z-index: 5;
}

.rwy-schedule .rs-now-line {
  position: absolute;
  top: -5px;
  bottom: -5px;
  width: 2px;
  background: #e53935;
  border-radius: 2px;
  z-index: 10;
  transition: left 1s linear;
}
.rwy-schedule .rs-now-line::before {
  content: '';
  position: absolute;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 6px;
  height: 6px;
  background: #e53935;
  border-radius: 50%;
}

.rwy-schedule .rs-axis {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 0.75rem;
  margin-top: 0.25rem;
  margin-bottom: 0.9rem;
}
.rwy-schedule .rs-axis-ticks {
  display: flex;
  justify-content: space-between;
  font-family: var(--md-code-font, monospace);
  font-size: 0.6rem;
  color: var(--md-default-fg-color--light);
}

.rwy-schedule .rs-status-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
}
.rwy-schedule .rs-status-card {
  border: 1px solid var(--md-default-fg-color--lightest);
  border-radius: 4px;
  padding: 0.6rem 0.8rem;
  background: var(--md-default-bg-color);
}
.rwy-schedule .rs-status-card.active {
  border-left: 3px solid var(--md-primary-fg-color);
}
.rwy-schedule .rs-status-card.inactive {
  border-left: 3px solid var(--md-default-fg-color--lightest);
}
.md-typeset .rwy-schedule .rs-sc-label {
  font-size: 0.65rem;
  font-weight: 800 !important;
  color: var(--md-default-fg-color);
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.rwy-schedule .rs-sc-rwy {
  font-family: var(--md-code-font, monospace);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--md-default-fg-color);
}
.rwy-schedule .rs-sc-sub {
  font-size: 0.7rem;
  color: var(--md-default-fg-color--light);
  margin-top: 3px;
}
.rwy-schedule .rs-sc-sub span {
  color: var(--md-typeset-a-color);
  font-weight: 600;
}

.rwy-schedule .rs-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--md-primary-fg-color);
  margin-right: 5px;
  animation: rs-pulse 2s infinite;
}
.rwy-schedule .rs-dot.off {
  background: var(--md-default-fg-color--lighter);
  animation: none;
}
@keyframes rs-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

@media (max-width: 480px) {
  .rwy-schedule .rs-row,
  .rwy-schedule .rs-axis { grid-template-columns: 80px 1fr; }
  .rwy-schedule .rs-status-grid { grid-template-columns: 1fr; }
  .rwy-schedule .rs-bar-label { font-size: 0.55rem; }
}
</style>

<div class="rs-header">
  <div>
    <div class="rs-clock" style="text-align:left;" id="rs-clock">--:--:--Z</div>
    <div class="rs-clock-label" style="text-align:left;" id="rs-today">—</div>
  </div>
  <div style="text-align:right;">
  </div>
</div>

<div class="rs-legend">
  <div class="rs-legend-item"><div class="rs-legend-box" style="background:var(--md-primary-fg-color);"></div> Active</div>
  <div class="rs-legend-item"><div class="rs-legend-box" style="background:var(--md-default-bg-color); border:1px solid var(--md-default-fg-color--lightest);"></div> Inactive</div>
  <div class="rs-legend-item"><div class="rs-legend-line"></div> Now</div>
</div>

<div class="rs-row">
  <div>
    <div class="rs-rwy-name">13/31</div>
  </div>
  <div class="rs-bar-wrap">
    <div class="rs-bar-bg"></div>
    <div id="rs-1331-segments"></div>
    <div class="rs-now-line" id="rs-now1"></div>
  </div>
</div>

<div class="rs-row">
  <div>
    <div class="rs-rwy-name">06/24</div>
  </div>
  <div class="rs-bar-wrap">
    <div class="rs-bar-bg"></div>
    <div id="rs-0624-segments"></div>
    <div class="rs-now-line" id="rs-now2"></div>
  </div>
</div>

<div class="rs-axis">
  <div></div>
  <div class="rs-axis-ticks">
    <span>0000</span><span>0200</span><span>0400</span><span>0600</span>
    <span>0800</span><span>1000</span><span>1200</span><span>1400</span>
    <span>1600</span><span>1800</span><span>2000</span><span>2200</span><span>2400</span>
  </div>
</div>

<div class="rs-status-grid">
  <div class="rs-status-card" id="rs-card-1331">
    <div class="rs-sc-label">RWY 13/31</div>
    <div class="rs-sc-rwy" id="rs-state-1331">—</div>
    <div class="rs-sc-sub" id="rs-sub-1331">—</div>
  </div>
  <div class="rs-status-card" id="rs-card-0624">
    <div class="rs-sc-label">RWY 06/24</div>
    <div class="rs-sc-rwy" id="rs-state-0624">—</div>
    <div class="rs-sc-sub" id="rs-sub-0624">—</div>
  </div>
</div>

<script>
(function () {
  // Schedules in minutes from 0000Z. 1440 = end of day.
  // Day index: 0 = Sun, 1 = Mon, ..., 6 = Sat (UTC)
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // RWY 13/31
  //   MON, WED, THU, FRI, SUN: H24
  //   TUE, SAT: 0000-1500, 1900-2359
  var SCHED_1331 = {
    0: [[0, 1440]],                  // Sun H24
    1: [[0, 1440]],                  // Mon H24
    2: [[0, 900], [1140, 1440]],     // Tue
    3: [[0, 1440]],                  // Wed H24
    4: [[0, 1440]],                  // Thu H24
    5: [[0, 1440]],                  // Fri H24
    6: [[0, 900], [1140, 1440]]      // Sat
  };

  // RWY 06/24
  //   MON, TUE, THU, FRI, SAT: 0000-2200, 2220-2359
  //   WED, SUN: 0000-1630, 2130-2359
  var SCHED_0624 = {
    0: [[0, 990], [1290, 1440]],     // Sun
    1: [[0, 1320], [1340, 1440]],    // Mon
    2: [[0, 1320], [1340, 1440]],    // Tue
    3: [[0, 990], [1290, 1440]],     // Wed
    4: [[0, 1320], [1340, 1440]],    // Thu
    5: [[0, 1320], [1340, 1440]],    // Fri
    6: [[0, 1320], [1340, 1440]]     // Sat
  };

  function pct(m) { return (m / 1440) * 100; }
  function fmtHHMM(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = Math.floor(m % 60);
    return String(h).padStart(2, '0') + String(mm).padStart(2, '0') + 'Z';
  }
  function fmtDur(m) {
    if (m < 0) m = 0;
    var h = Math.floor(m / 60), mm = Math.floor(m % 60);
    if (h === 0) return mm + 'm';
    return h + 'h ' + mm + 'm';
  }

  function renderSegments(containerId, segments) {
    var c = document.getElementById(containerId);
    c.innerHTML = '';
    var wrap = c.parentElement; // .rs-bar-wrap
    segments.forEach(function (seg) {
      var start = seg[0], end = seg[1];
      var widthPct = pct(end - start);
      var bar = document.createElement('div');
      bar.className = 'rs-bar-active';
      bar.style.left = pct(start) + '%';
      bar.style.width = widthPct + '%';
      c.appendChild(bar);

      // Only draw a label if the segment is wide enough to hold it
      if (widthPct >= 10) {
        var label = document.createElement('div');
        label.className = 'rs-bar-label';
        label.style.left = pct((start + end) / 2) + '%';
        label.textContent = fmtHHMM(start) + ' – ' + fmtHHMM(end >= 1440 ? 1439 : end);
        c.appendChild(label);

        // If the centred label overflows the bar, anchor it to the segment edge instead
        var wrapRect = wrap.getBoundingClientRect();
        var labRect = label.getBoundingClientRect();
        if (labRect.right > wrapRect.right - 2) {
          label.style.left = 'auto';
          label.style.right = (100 - pct(end >= 1440 ? 1440 : end)) + '%';
          label.style.marginRight = '4px';
          label.style.transform = 'translateY(-50%)';
        } else if (labRect.left < wrapRect.left + 2) {
          label.style.left = pct(start) + '%';
          label.style.marginLeft = '4px';
          label.style.transform = 'translateY(-50%)';
        }
      }
    });
  }

  function describeSchedule(segs) {
    if (segs.length === 1 && segs[0][0] === 0 && segs[0][1] >= 1440) return 'H24';
    return segs.map(function (s) {
      return fmtHHMM(s[0]) + '–' + fmtHHMM(s[1] >= 1440 ? 1439 : s[1]);
    }).join(', ');
  }

  function activeNow(segs, t) {
    for (var i = 0; i < segs.length; i++) {
      if (t >= segs[i][0] && t < segs[i][1]) return true;
    }
    return false;
  }

  // minutes until next state change, scanning today and tomorrow if needed
  function nextChange(daySegs, dayIdx, t) {
    var todaySegs = daySegs[dayIdx];
    var active = activeNow(todaySegs, t);

    // build state transitions for today: list of times when state flips
    var flips = [];
    todaySegs.forEach(function (s) {
      if (s[0] > 0) flips.push(s[0]);                 // inactive -> active
      if (s[1] < 1440) flips.push(s[1]);              // active -> inactive
    });
    flips.sort(function (a, b) { return a - b; });

    for (var i = 0; i < flips.length; i++) {
      if (flips[i] > t) {
        return { in: flips[i] - t, at: flips[i], newState: !active };
      }
    }

    // no flip today — check start of tomorrow
    var tomorrow = daySegs[(dayIdx + 1) % 7];
    var tStart = tomorrow[0][0];
    var tomorrowActiveAtMidnight = (tStart === 0);
    if (tomorrowActiveAtMidnight !== active) {
      return { in: (1440 - t) + 0, at: 0, newState: tomorrowActiveAtMidnight };
    }
    // otherwise look for first flip in tomorrow
    var tFlips = [];
    tomorrow.forEach(function (s) {
      if (s[0] > 0) tFlips.push(s[0]);
      if (s[1] < 1440) tFlips.push(s[1]);
    });
    tFlips.sort(function (a, b) { return a - b; });
    if (tFlips.length) {
      return { in: (1440 - t) + tFlips[0], at: tFlips[0], newState: !active };
    }
    return null;
  }

  function update() {
    var now = new Date();
    var hh = String(now.getUTCHours()).padStart(2, '0');
    var mm = String(now.getUTCMinutes()).padStart(2, '0');
    var ss = String(now.getUTCSeconds()).padStart(2, '0');
    document.getElementById('rs-clock').textContent = hh + ':' + mm + ':' + ss + 'Z';

    var day = now.getUTCDay();
    document.getElementById('rs-today').textContent = DAYS[day] + ' (UTC)';

    var total = now.getUTCHours() * 60 + now.getUTCMinutes() + now.getUTCSeconds() / 60;
    var p = pct(total) + '%';
    document.getElementById('rs-now1').style.left = p;
    document.getElementById('rs-now2').style.left = p;

    var segs1331 = SCHED_1331[day];
    var segs0624 = SCHED_0624[day];

    renderSegments('rs-1331-segments', segs1331);
    renderSegments('rs-0624-segments', segs0624);

    // status cards
    [
      {
        active: activeNow(segs1331, total),
        change: nextChange(SCHED_1331, day, total),
        card: 'rs-card-1331', state: 'rs-state-1331', sub: 'rs-sub-1331'
      },
      {
        active: activeNow(segs0624, total),
        change: nextChange(SCHED_0624, day, total),
        card: 'rs-card-0624', state: 'rs-state-0624', sub: 'rs-sub-0624'
      }
    ].forEach(function (r) {
      var card = document.getElementById(r.card);
      card.classList.remove('active', 'inactive');
      card.classList.add(r.active ? 'active' : 'inactive');
      document.getElementById(r.state).textContent = r.active ? 'Active' : 'Inactive';
      if (r.change) {
        var verb = r.change.newState ? 'Opens' : 'Closes';
        document.getElementById(r.sub).innerHTML =
          verb + ' at <span>' + fmtHHMM(r.change.at) + '</span> · in <span>' + fmtDur(r.change.in) + '</span>';
      } else {
        document.getElementById(r.sub).innerHTML = r.active ? 'H24 today' : 'Closed all day';
      }
    });
  }

  update();
  setInterval(update, 1000);
})();
</script>
</div>

Below is a table of the Take-Off Run available

**Take-off Run Available.**
<table>
  <thead>
    <tr>
      <th style="text-align:center">Runway</th>
      <th style="text-align:center">Intersection</th>
      <th style="text-align:center">TORA ft (m)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2" style="text-align:center"><strong>06</strong></td>
      <td style="text-align:center">E4</td>
      <td style="text-align:center">6,854 (2089)</td>
    </tr>
    <tr>
      <td style="text-align:center">E5</td>
      <td style="text-align:center">10,098 (3078)</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align:center"><strong>24</strong></td>
      <td style="text-align:center">E1</td>
      <td style="text-align:center">9,951 (3033)</td>
    </tr>
    <tr>
      <td style="text-align:center">E2</td>
      <td style="text-align:center">7,733 (2357)</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align:center"><strong>13</strong></td>
      <td style="text-align:center">F1</td>
      <td style="text-align:center">6,148 (1874)</td>
    </tr>
    <tr>
      <td style="text-align:center">F2</td>
      <td style="text-align:center">4,701 (1433)</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align:center"><strong>31</strong></td>
      <td style="text-align:center">F4</td>
      <td style="text-align:center">4,948 (1508)</td>
    </tr>
    <tr>
      <td style="text-align:center">F5</td>
      <td style="text-align:center">6,516 (1986)</td>
    </tr>
  </tbody>
</table>

!!! warning

    Runway 31 is only for departures.

## Routes

Local flights within RPHI and some international flights are to use routes given below. Simbrief also give a standard route which looks like this

![Simbrief Routes](../../../assets/img/simbrief.png)

If your route is still invalid, a controller will send you a private message with your new route. Routes within RPHI are to follow the half-moon principle in both RVSM and non-RVSM conditions. During events you will have 5 minutes between the time you request clearance and the time you request pushback, or you will have to wait until a new slot is available.

!!! warning

    During events it is important that you put your EOBT in your flight plan as 
    controllers will use that to determine your takeoff slot.

### Manila TMA Routes

File your flight plan to match the table below.

| Sector        | Arrival                                                                          | Departure                                         |
|:-------------:|:---------------------------------------------------------------------------------|:--------------------------------------------------|
| Central North | CIA W16 MIA                                                                      | MIA DCT CAB                                       |
| Central East  | POLIO DCT MIA                                                                    | MIA DCT JOM                                       |
| Central West  | GUKUM / REKEL / LEGED / TOKON DCT LUBAN DCT MIA                                  | MIA L628 KARAG<br>MIA M765 EXOLO<br>MIA M646 BUCAL |
| Central South | IBAGO B472 LIGPA DCT MIA<br>LAIYA B473 LIGPA DCT MIA<br>CONDE W11 MIA<br>AKDAP DCT MIA | MIA A461 VERDE<br>MIA B462 IPATA<br>MIA W15 TIMON |


- **RPLC → RPLL:** OLIVA
- **RPLB → RPLL:** OLONG
- **RPLL → RPVV:** MIA M646 until OLRAX
- **RPVV → RPLL:** join TELEN W3 OLRAX M646 MIA

## Waypoint Restrictions

<h3 style="text-align:center"><strong>Waypoint Restrictions</strong></h3>

<table>
  <thead>
    <tr>
      <th style="text-align:center">FIR</th>
      <th style="text-align:center">Waypoint</th>
      <th style="text-align:center">Airway</th>
      <th style="text-align:center">Altitude (FL)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align:center"><strong>HONG KONG</strong></td>
      <td style="text-align:center"><strong>NOMAN / SABNO</strong></td>
      <td style="text-align:center"><strong>A583 / A461 / M501</strong></td>
      <td style="text-align:center"><strong>300 / 340 / 380</strong></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align:center"><strong>SINGAPORE</strong></td>
      <td style="text-align:center"><strong>TEGID</strong></td>
      <td style="text-align:center"><strong>M767</strong></td>
      <td style="text-align:center"><strong>310 / 320 / 350 / 360 / 390 / 400</strong></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align:center"><strong>LAXOR</strong></td>
      <td style="text-align:center"><strong>L649</strong></td>
      <td style="text-align:center"><strong>300 / 380</strong></td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>M772</strong></td>
      <td style="text-align:center"><strong>300 / 380</strong></td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>N884</strong></td>
      <td style="text-align:center"><strong>320 / 360 / 400</strong></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align:center"><strong>HO CHI MINH</strong></td>
      <td rowspan="2" style="text-align:center"><strong>PANDI / ARESI</strong></td>
      <td style="text-align:center"><strong>M765 / L628</strong></td>
      <td style="text-align:center"><strong>280 / 340</strong></td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>N500</strong></td>
      <td style="text-align:center"><strong>300</strong></td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>MIGUG</strong></td>
      <td style="text-align:center"><strong>N892</strong></td>
      <td style="text-align:center"><strong>310 / 320 / 350 / 360 / 390 / 400</strong></td>
    </tr>
  </tbody>
</table>

## Clearance

On first contact with the controller that will issue your clearance, it is recommended for you to give
the following information:

- Your bay number
- Your aircraft type
- The ATIS information letter
- Runway (If not you will be issued to either 06 or 24)

??? phraseology "Phraseology"

    **PAL300**: Clearance Delivery, PAL300, stand 10, A-3-2-1, with Information Alpha, request clearance Hong Kong, runway 06

!!! warning

    Radio Checks on first contact are **discouraged** when building communication with the controller. 
    It's best to greet or ask the controller, should you need any help before clearance issuance.

    Be straightforward and concise as possible when communicating within a controlled frequency. 

Once you have requested for clearance, the controller will either tell you to standby, or give your clearance on the spot. Clearances include your routing, flight level restrictions, departure instructions and your squawk.

You must read back the clearance in full. Listen carefully to all details that the controller gives you, and if you are unsure about your clearance, **let the controller know.**

??? phraseology "Phraseology"

    === "Non-Radar"

        **CEB585**: Clearance Delivery, CEB585, Stand 120, A-3-2-0 with information A, request clearance Mactan, runway 06.

        **RPLL_DEL**: CEB585, cleared Mactan, W25 BATAY, RUNWAY 06 IPATA2R, Climb 7000, Squawk 4251

    === "Radar"

        **CEB585**: Clearance Delivery, CEB585, Stand 120, A-3-2-0 with information A, request clearance Mactan, runway 06.

        **RPLL_DEL**: CEB585, cleared Mactan, W25 BATAY, RUNWAY 06, fly runway heading, climb 7000ft, expect radar vectors IPATA, squawk 4251

## Start-up

Call Clearance Delivery (**125.1**) for your clearance about 5 minutes before you plan to start. Once cleared, the sequence is:

1. **Clearance Delivery (125.1)**: ATC clearance
2. **Manila Ground (121.8)**: start-up clearance
3. **Apron Control**: pushback, or any other movement on the apron

If you don't start up within the time given, your clearance is void. Let Clearance Delivery know if you expect a delay.

## Pushback

Normally, a controller will instruct you to push back to the nearest start-up point. The location of the start-up points are indicated in available charts 

!!! warning 

    1. **Do not preplan your pushback!**
    2. Connect the tug first!
    3. No 180° turns at Terminal 1 start-up points **S1**, **S2** and **S7**, for any aircraft type.

??? phraseology "Phraseology"

    **CEB585**: Apron Control Three, CEB585, Stand 120, request push, runway 06.

    **RPLL_3_RMP**: CEB585, push approved, S14, face G12

  A controller may push you to a certain reference point due traffic

??? phraseology "Phraseology"	

    **CEB585**: Apron Control Three, CEB585, Stand 120, request push, runway 06.

    **RPLL_3_RMP**: CEB585, push approved, abeam gate 119, face G12


## Departure

The departure procedure is decided by an online Approach (**APP**) or En-route Controller (**CTR**). When both are offline, Standard Instrument Departures (**SIDs**) are given by the aerodrome controllers (**TWR**, **GND** or **DEL**). When either **APP** or **CTR** is online, they decide if departures will be given radar vectors (climb and heading instructions) to the TMA exit points or will be following a **SID**.

When **APP** or **CTR** is online, after passing 2000 feet or 5 DME from RPLL, report your passing altitude to **APP**  or **CTR**. This is to help them identify you successfully in their radar screens.

??? phraseology "Phraseology"

    **PAL300**: “Manila Departure, PAL300, on runway heading, passing 2000 climbing 7000”

    **RPLL_F_APP**: “PAL300, radar identified, continue climb 7000”

### Runway 13

- Start your take-off roll at **Arrow 1**.
- Departures from the South General Aviation area enter at **F1B**, not at H3 or start-up point S22.

### Runway 31

For all departing IFR traffic on runway 31 must use the **HARBO1** Departure.

<div markdown class="grid" style="grid-template-columns: 1fr 1fr; gap: 1rem;">
<div markdown>
![Image title](../../../assets/img/31.png)
</div>
<div markdown>
After HARBO, Maintain 318°(M) until instructed by ATC.
</div>
</div>

### Runway Occupancy Time-Departure (ROTD)

At RPLL we implement ROTD - Runway Occupancy Time-Departure for **A320 and lower**. ROTD of 45 seconds will start at the time the aircraft reaches no 1 position (lined-up on the runway threshold marker) and the pilot reads back the ATC’s take-off clearance to the time it is airborne (wheels off the ground).

## Arrival

When arriving in to Manila, it is best for you to be in between FL160 and FL200 when reaching the border of the TMA or the start of the [STAR](https://learn.vatphil.com/briefings/arrival/star/). On initial contact with Manila Approach (RPLL_APP), report your current level.

??? phraseology "Phraseology"

    **PAL301**: “Manila Approach, PAL301, FL180, inbound TADEL”

APP will then issue your arrival clearance including the type of approach to expect to the active runway. APP will either give you radar vectors for the ILS or via a STAR. By default, controllers will issue you a STAR followed by radar vectors for the ILS.

??? phraseology "Phraseology"

    **RPLL_APP**: “PAL301, radar contact, cleared Manila expect radar vectors ILS 06”

    **PAL301**: “Cleared Manila expect radar vectors ILS 06, PAL301”

    **RPLL_APP**: “PAL301, maintain present heading, descend 10,000, QNH 1011”

    **PAL301**: “maintain present heading, descend 10,000, QNH 1011, PAL301”

!!! warning

    If APP **did not** give you any turns after you have passed the last waypoint on your routing, maintain your present heading.

Below is the mandatory speed restrictions when under vectors by approach.
<p style="color: #c62828; font-style: italic; font-weight: bold; text-align: center;">Please follow the following table unless instructed by ATC.</p>

<table>
  <thead>
    <tr>
      <th style="text-align:center">Category</th>
      <th style="text-align:center">Distance (NM)</th>
      <th style="text-align:center">Speed (IAS)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align:center"><strong>All</strong></td>
      <td style="text-align:center">Crossing STAR Waypoint</td>
      <td style="text-align:center">250</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>All</strong></td>
      <td style="text-align:center">20</td>
      <td style="text-align:center">210</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>All</strong></td>
      <td style="text-align:center">10 FINAL</td>
      <td style="text-align:center">180</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>C & D</strong></td>
      <td style="text-align:center">FAF/FAP</td>
      <td style="text-align:center">150</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>ATR</strong></td>
      <td style="text-align:center">5</td>
      <td style="text-align:center">150</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>A & B</strong></td>
      <td style="text-align:center">5</td>
      <td style="text-align:center">130</td>
    </tr>
  </tbody>
</table>

## Manila Approach

### Scope configurations

=== "One scope"
    <figure markdown style="float: left; margin-right: 1.5rem; width: 40%;">
    ![One Scope](../../../assets/img/RPHI/4.png)
    </figure>

    | Designator   | Limits         | Freq    |
    | ------------ | -------------- | ------- |
    | RPLL_APP[^2] | 1500ft – FL150[^1] | 124.800 |

    <div style="clear: both;"></div>

=== "Two scope"
    <figure markdown style="float: left; margin-right: 1.5rem; width: 40%;">
    ![Two Scope](../../../assets/img/RPHI/3.png)
    </figure>

    | Designator   | Limits             | Freq    |
    | ------------ | ------------------ | ------- |
    | RPLL_F_APP   | 1500ft – FL150[^1] | 124.400 |
    | RPLL_APP[^2] | 8000ft – FL150[^1] | 124.800 |

    <div style="clear: both;"></div>

=== "Three scope"
    <figure markdown style="float: left; margin-right: 1.5rem; width: 40%;">
    ![Three Scope](../../../assets/img/RPHI/2.png)
    </figure>

    | Designator     | Limits             | Freq    |
    | -------------- | ------------------ | ------- |
    | RPLL_F_APP     | 1500ft – FL150[^1] | 124.400 |
    | RPLL_N_APP[^2] | 8000ft – FL150[^1] | 119.900 |
    | RPLL_S_APP     | 8000ft – FL150[^1] | 127.700 |

    <div style="clear: both;"></div>
</div>

[^1]: Vertical limit of FL150 can be increased to a maximum of FL250.
[^2]: Can control top-down Clark TMA which includes RPLC and RPLB. But check the controller information if they do!


## Vacating

You must vacate the runway as fast as possible in order for TWR to make best use of the runway.

You have not vacated the runway until you have fully passed the runway stop bar, so **DO NOT STOP UNTIL YOU ARE FULLY ON A TAXIWAY** or you might cause a go around.

<table>
  <thead>
    <tr>
      <th style="text-align:center">Runway</th>
      <th style="text-align:center">Category</th>
      <th style="text-align:center">Exit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2" style="text-align:center"><strong>06</strong></td>
      <td style="text-align:center">A, B, C and Lower</td>
      <td style="text-align:center">R2, R3, E4</td>
    </tr>
    <tr>
      <td style="text-align:center">D and Higher</td>
      <td style="text-align:center">E2 / R1 / E1 / H1</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align:center"><strong>24</strong></td>
      <td style="text-align:center">A, B, C and Lower</td>
      <td style="text-align:center">R4, E4</td>
    </tr>
    <tr>
      <td style="text-align:center">D and Higher</td>
      <td style="text-align:center">R5 / R6 / E5 / H2</td>
    </tr>
    <tr>
      <td rowspan = "2" style="text-align:center"><strong>13</strong></td>
      <td style="text-align:center">A, B, C and Lower</td>
      <td style="text-align:center">F4 / F5 / G3 / P4</td>
    </tr>
	<tr>
      <td style="text-align:center">D Limited to A321 or similar</td>
      <td style="text-align:center">F4 / F5 / G3 / P4</td>
    </tr>
  </tbody>
</table>

The controller may give you a taxi instruction to vacate and some might not. If so, keep moving until you are vacated and hold position until GND has given you further instructions to taxi.

### Runway Occupancy Time-Arrivals (ROTA)
For arrivals we implement ROTA - Runway Occupancy Time-Arrivals for **A320 and lower**. ROTA of 55 seconds will start at the time the aircraft reaches above the threshold marker to the time it vacates.

*[ROTD]: Runway Occupancy Time-Departure
*[ROTA]: Runway Occupancy Time-Arrivals
*[EOBT]: Estimated off block time
*[TOBT]: Target off block time
*[TSAT]: Target start approval time
*[ASRT]: Actual start up time
*[TTOT]: Target takeoff time
*[CTOT]: Calculated takeoff time
*[RPLL_DEL]: Clearance Delivery
*[RPLL_GND]: Manila Ground
*[RPLL_1_RMP]: Apron Control One
*[RPLL_2_RMP]: Apron Control Two
*[RPLL_3_RMP]: Apron Control Three
*[RPLL_G_RMP]: Apron Control GenAv
*[RPLL_TWR]: Manila Tower
*[RPLL_F_APP]: Manila Departures/Finals
*[RPLL_N_APP]: Manila Approach
*[RPLL_S_APP]: Manila Approach
*[RPLL_P_GND]: Manila Planner