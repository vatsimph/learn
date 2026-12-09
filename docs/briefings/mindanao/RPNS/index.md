# RPNS - Siargao Airport

<div class="metar-widget" data-icao="RPNS">
<style>
.metar-widget { margin: 1rem 0; }
.metar-card {
  display: flex; flex-direction: column; gap: 0.45rem; padding: 0.75rem 1rem;
  border: 1px solid var(--md-default-fg-color--lightest);
  border-left: 4px solid var(--md-primary-fg-color, #4051b5);
  border-radius: 4px; background: var(--md-code-bg-color);
}
.metar-raw {
  font-family: var(--md-code-font, monospace); font-size: 0.75rem; line-height: 1.7;
  color: var(--md-default-fg-color); white-space: pre-wrap; letter-spacing: 0.02em;
}
.metar-loading {
  font-size: 0.75rem; color: var(--md-default-fg-color--light);
  letter-spacing: 0.04em; padding: 0.25rem 0;
}
</style>

<div class="metar-loading" id="metar-loading-RPNS">Fetching METAR...</div>
<div class="metar-card" id="metar-card-RPNS" style="display:none;"></div>
</div>

<script>
(function () {
  var ICAO = "RPNS";
  var loadingEl = document.getElementById("metar-loading-" + ICAO);
  var cardEl    = document.getElementById("metar-card-" + ICAO);
  function render(metar) { cardEl.innerHTML = '<div class="metar-raw">' + metar + '</div>'; cardEl.style.display = ""; loadingEl.style.display = "none"; }
  function renderError(msg) { cardEl.innerHTML = '<div class="metar-raw" style="color:#b71c1c;">' + msg + '</div>'; cardEl.style.display = ""; loadingEl.style.display = "none"; }
  function fetchMetar() {
    fetch("https://metar.vatsim.net/" + ICAO + "?format=json")
      .then(function(r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function(data) { if (!data || !data.length || !data[0].metar) { renderError("No METAR available for " + ICAO + "."); return; } render(data[0].metar); })
      .catch(function(e) { renderError(e.message || "Network error."); });
  }
  fetchMetar();
  setInterval(fetchMetar, 5000);
})();
</script>

## General
Siargao Airport (RPNS) is a Principal Class 2 airport serving Siargao Island in Surigao del Norte, a popular surfing and tourist destination in the Caraga region of Mindanao. It has a single runway (01/19) and handles domestic flights and general aviation.

The airport reference point (ARP) is 095131N 1260055E, aerodrome elevation 33 FT.

!!! airspace "Airspace"

    - **Siargao ATZ** — circle 5 NM radius centered on the ARP (095131N 1260055E), surface up to but excluding 2000 FT (Class B). Aerodrome control is provided by **Siargao Tower (RPNS_TWR)**.
    - There is no control zone, terminal area, or radar approach service; it is a tower-only aerodrome.
    - **Transition altitude:** not published.

## Charts
<div class="chart-picker" data-icao="RPNS"></div>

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
      <td style="text-align:center"><strong>RPNS_TWR</strong></td>
      <td style="text-align:center">Siargao Tower</td>
      <td style="text-align:center">127.100</td>
      <td style="text-align:center">ATZ, SFC up to excluding 2000 ft</td>
    </tr>
  </tbody>
</table>

!!! info "When no controller is online"

    When no Philippine controller is online, operate under **UNICOM (122.800)** and self-announce your intentions. When **Butuan Approach (RPME_APP)** or **Manila Control (CTR)** is online, monitor it for traffic information.

## Runways

<div markdown="1">
Siargao has 1 runway (01/19), 1347 x 30 M, concrete, PCN 488/R/B/W/U.

There are no approach lights. Below is a table of the declared distances.
</div>

**Declared Distances (metres).**
<table>
  <thead>
    <tr>
      <th style="text-align:center">Runway</th>
      <th style="text-align:center">TORA (m)</th>
      <th style="text-align:center">TODA (m)</th>
      <th style="text-align:center">ASDA (m)</th>
      <th style="text-align:center">LDA (m)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="text-align:center"><strong>01</strong></td><td style="text-align:center">1347</td><td style="text-align:center">1407</td><td style="text-align:center">1347</td><td style="text-align:center">1347</td></tr>
    <tr><td style="text-align:center"><strong>19</strong></td><td style="text-align:center">1347</td><td style="text-align:center">1407</td><td style="text-align:center">1347</td><td style="text-align:center">1347</td></tr>
  </tbody>
</table>

## Operations

Siargao Tower provides aerodrome control only, and the aerodrome operates VFR. On first contact, give your parking position and aircraft type, and request your departure clearance. There is no radar approach service; expect a visual approach to the runway in use.

!!! warning

    With a single runway and no radar service, maintain a good lookout and fly the circuit accurately. Never enter or backtrack the runway until you have been explicitly cleared to do so. Read back any hold short instruction with **"HOLDING SHORT"**.

??? phraseology "Phraseology"

    **RP-C123**: Siargao Tower, RP-C123, GA apron, request taxi, runway 01.

    **RPNS_TWR**: RP-C123, taxi to holding point runway 01.

    **RP-C123**: Taxi to holding point runway 01, RP-C123.

## VFR Area Chart

![RPNS VFR Area Chart](../../../assets/img/RPNS%20VFR/VFR%20Area%20Chart%20RPNS.png)

The chart shows the published VFR **arrival** (magenta) and **departure** (blue) routes and the visual reporting points around Siargao.

## General Procedures for VFR Flights

The following procedures apply to all VFR flights entering, leaving or operating within the Siargao ATZ.

1. Departing VFR flights shall maintain a listening watch on **Butuan Approach (121.3 MHZ)**. Report to Siargao Tower when switching to Butuan Approach.
2. Arriving VFR flights shall remain in contact with **Butuan Approach (121.3 MHZ)** until instructed to switch to **Siargao Tower (127.1 MHZ)**.
3. Advisories and traffic information shall be acknowledged.
4. Any deviation from the procedures shall be advised without delay to the appropriate ATS unit.
5. Helicopters are treated as fixed-wing aircraft and follow the same VFR arrival and departure procedures.

## VFR Departures

=== "RWY 01"

    **Northwest Bound:** Turn left towards DEL CARMEN, then LOONAN BAY. Continue climbing towards the South of HALIAN ISLAND and proceed to destination. Report approaching LOONAN BAY and abeam HALIAN ISLAND, and report switching to Butuan Approach.

    **South Bound:** Turn left for a left downwind departure. Report to Siargao Tower when proceeding towards MIDDLE BUCAS GRANDE. Report 5 miles out and switching to Butuan Approach.

=== "RWY 19"

    **Northwest Bound:** Turn right towards LOONAN BAY. Continue climbing towards the South of HALIAN ISLAND. Report approaching LOONAN BAY and abeam HALIAN ISLAND, and report switching to Butuan Approach.

    **South Bound:** Fly runway heading towards MIDDLE BUCAS GRANDE. Report 5 miles out and switching to Butuan Approach.

## VFR Arrivals

=== "RWY 01"

    **From the Northwest:** Report North of HALIAN ISLAND. Fly towards BABAN LAGOON. Request to join left downwind RWY 01 or proceed as instructed by Siargao Tower.

    **From the South:** Report approaching KANLANUK BAY, follow the shoreline and report approaching BUCAS POINT. Report approaching PAMAY BAY and request to join left base RWY 01 or proceed as instructed by Siargao Tower.

=== "RWY 19"

    **From the Northwest:** Report North of HALIAN ISLAND. Fly towards BABAN LAGOON. Request to join right base RWY 19 or proceed as instructed by Siargao Tower.

    **From the South:** Report approaching KANLANUK BAY, follow the shoreline and report approaching BUCAS POINT. Report approaching PAMAY BAY and request to join right downwind RWY 19 or proceed as instructed by Siargao Tower.


## Traffic Circuit

=== "RWY 01"

    ![RPNS Traffic Circuit RWY 01](../../../assets/img/RPNS%20VFR/Traffic%20Circuit%20RWY%2001.png)

    **Left-hand circuit.** Aircraft at **105 KT or less** fly the inner circuit (1.0 NM from the runway); aircraft at **106 KT or more** fly the outer circuit (2.0 NM).

=== "RWY 19"

    ![RPNS Traffic Circuit RWY 19](../../../assets/img/RPNS%20VFR/Traffic%20Circuit%20RWY%2019.png)

    **Right-hand circuit.** Aircraft at **105 KT or less** fly the inner circuit (1.0 NM from the runway); aircraft at **106 KT or more** fly the outer circuit (2.0 NM).

!!! info "Circuit entry and exit"

    - **Arriving aircraft** shall enter the traffic circuit on the **downwind leg at an angle of 45 degrees**.
    - **Departing aircraft** shall follow the traffic circuit and **leave the circuit at an angle of 45 degrees**.

## Visual Landmarks and Reporting Points

<table>
  <thead>
    <tr>
      <th style="text-align:center">Reporting Point</th>
      <th style="text-align:center">Coordinates</th>
      <th style="text-align:center">Distance from ARP (NM)</th>
      <th style="text-align:center">Relative Position</th>
      <th style="text-align:center">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="text-align:center"><strong>BABAN LAGOON</strong></td><td style="text-align:center">095357N 1255742E</td><td style="text-align:center">4.0</td><td style="text-align:center">NW</td><td style="text-align:center">Lagoon northwest of the airport</td></tr>
    <tr><td style="text-align:center"><strong>BUCAS POINT</strong></td><td style="text-align:center">094535N 1255502E</td><td style="text-align:center">8.3</td><td style="text-align:center">SW</td><td style="text-align:center">Northwestern tip of Bucas Grande Island</td></tr>
    <tr><td style="text-align:center"><strong>DEL CARMEN</strong></td><td style="text-align:center">095209N 1255812E</td><td style="text-align:center">2.75</td><td style="text-align:center">WNW</td><td style="text-align:center">Municipality west of the airport</td></tr>
    <tr><td style="text-align:center"><strong>HALIAN ISLAND</strong></td><td style="text-align:center">095531N 1254835E</td><td style="text-align:center">12.8</td><td style="text-align:center">WNW</td><td style="text-align:center">Island between Siargao and Dinagat Islands</td></tr>
    <tr><td style="text-align:center"><strong>KANLANUK BAY</strong></td><td style="text-align:center">093958N 1255442E</td><td style="text-align:center">13.0</td><td style="text-align:center">SW</td><td style="text-align:center">Largest bay on the west of Bucas Grande Island</td></tr>
    <tr><td style="text-align:center"><strong>LOONAN BAY</strong></td><td style="text-align:center">095249N 1255502E</td><td style="text-align:center">6.0</td><td style="text-align:center">W</td><td style="text-align:center">Bay on the eastern part of Siargao Island, east of Poneas Islet</td></tr>
    <tr><td style="text-align:center"><strong>MIDDLE BUCAS GRANDE</strong></td><td style="text-align:center">094242N 1255950E</td><td style="text-align:center">9.0</td><td style="text-align:center">S</td><td style="text-align:center">Middle of the three islands known as Bucas Grande</td></tr>
    <tr><td style="text-align:center"><strong>PAMAY BAY</strong></td><td style="text-align:center">094840N 1255826E</td><td style="text-align:center">3.8</td><td style="text-align:center">SW</td><td style="text-align:center">Small bay southwest of the airport, west of Bitoon and south of Del Carmen</td></tr>
  </tbody>
</table>

*[ATZ]: Aerodrome Traffic Zone
*[CTR]: Control Zone
*[VFR]: Visual Flight Rules
*[PCN]: Pavement Classification Number
*[RPME_APP]: Butuan Approach
*[RPNS_TWR]: Siargao Tower
*[ARP]: Aerodrome Reference Point
