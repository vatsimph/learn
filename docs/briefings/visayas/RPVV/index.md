# RPVV - Busuanga (Francisco B. Reyes) Airport

<div class="metar-widget" data-icao="RPVV">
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

<div class="metar-loading" id="metar-loading-RPVV">Fetching METAR...</div>
<div class="metar-card" id="metar-card-RPVV" style="display:none;"></div>
</div>

<script>
(function () {
  var ICAO = "RPVV";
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
Busuanga Airport (RPVV), officially Francisco B. Reyes Airport, is a Principal Class 2 airport serving the Coron / Busuanga area in northern Palawan. It has a single runway (08/26) and serves domestic flights and general aviation to one of the country's busiest island destinations.

The airport reference point (ARP) is 120719N 1200603E, aerodrome elevation 148 FT.

!!! warning "Terrain"

    Busuanga is surrounded by high terrain, with hills rising above 1,000 FT close to the aerodrome. Fly the published traffic circuit accurately and remain within the ATZ lateral and vertical limits.

!!! airspace "Airspace"

    - **Busuanga ATZ** — circle 5 NM radius centered on the ARP (120719N 1200603E), surface up to but excluding 3000 FT (Class B). Aerodrome control is provided by **Busuanga Tower (RPVV_TWR)**.
    - There is no control zone, terminal area, or radar approach service; it is a tower-only aerodrome.
    - **Transition altitude:** not published.

## Charts
<div class="chart-picker" data-icao="RPVV"></div>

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
      <td style="text-align:center"><strong>RPVV_TWR</strong></td>
      <td style="text-align:center">Busuanga Tower</td>
      <td style="text-align:center">126.700</td>
      <td style="text-align:center">ATZ, SFC up to excluding 3000 ft</td>
    </tr>
  </tbody>
</table>

!!! info "When no controller is online"

    When no Philippine controller is online, operate under **UNICOM (122.800)** and self-announce your intentions. When **Manila Control (CTR)** is online, monitor it for traffic information.

## Runways

<div markdown="1">
Busuanga has 1 runway (08/26), 1225 x 30 M.

Runway 26 is served by a PAPI (left, 3.0°). Runway 08 has no visual glide-slope guidance, and there are no approach lights on either runway.

Below is a table of the declared distances.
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
    <tr><td style="text-align:center"><strong>08</strong></td><td style="text-align:center">1225</td><td style="text-align:center">1325</td><td style="text-align:center">1265</td><td style="text-align:center">1225</td></tr>
    <tr><td style="text-align:center"><strong>26</strong></td><td style="text-align:center">1225</td><td style="text-align:center">1325</td><td style="text-align:center">1325</td><td style="text-align:center">1225</td></tr>
  </tbody>
</table>

## Operations

Busuanga Tower provides aerodrome control only, and the aerodrome operates VFR. On first contact, give your parking position and aircraft type, and request your departure clearance. There is no radar approach service; expect a visual approach to the runway in use.

!!! warning

    With a single runway, terrain all around and no radar service, fly the circuit accurately and maintain a good lookout. Never enter or backtrack the runway until you have been explicitly cleared to do so. Read back any hold short instruction with **"HOLDING SHORT"**.

??? phraseology "Phraseology"

    **RP-C123**: Busuanga Tower, RP-C123, GA apron, request taxi, runway 26.

    **RPVV_TWR**: RP-C123, taxi to holding point runway 26.

    **RP-C123**: Taxi to holding point runway 26, RP-C123.

## VFR Area Chart

![RPVV VFR Area Chart](../../../assets/img/RPVV%20VFR/VFR%20Area%20Chart%20RPVV.png)

The chart shows the published VFR **arrival** (magenta) and **departure** (blue) routes and the visual reporting points around Busuanga.

## VFR Departures

=== "RWY 08"

    **Southeast Bound:** After airborne, make a straight-out departure, then turn right towards the southeast of the airport. Report and exit via DIWARAN ISLAND or as instructed by ATC.

    **Southwest Bound:** After airborne, make a left downwind departure. Request ATC clearance to cross over the station at 2500 FT AGL or above. Fly southwest, report and exit via MANGLET ISLAND or as instructed by ATC.

    **North Bound:** After airborne, turn left and fly towards East of CLUB PARADISE RESORT, then report and exit via East of DUMANPALIT ISLAND or as instructed by ATC.

    **Northeast and East Bound:** After airborne, make a straight-out departure towards NAPUSCUD ISLAND, then exit South of TARA ISLANDS.

=== "RWY 26"

    **Southeast Bound:** After airborne, make a right downwind departure. Request to cross final RWY 26, then fly southeast of the airport. Report 5 NM southeast and exit via DIWARAN ISLAND or as instructed by ATC.

    **Southwest Bound:** After airborne, make a right downwind departure. Request ATC clearance to cross over the station at 2500 FT AGL or above. Fly southwest, report and exit via MANGLET ISLAND or as instructed by ATC.

    **North Bound:** After airborne, make a right downwind departure, then fly north. Report 5 NM north and exit via East of CLUB PARADISE RESORT, continuing towards East of DUMANPALIT ISLAND.

    **Northeast and East Bound:** After airborne, make a right downwind departure, then fly towards NAPUSCUD ISLAND and continue to southeast of TARA ISLANDS or as instructed by ATC.

## VFR Arrivals

=== "RWY 08"

    **From the Southeast:** Fly towards CORON TOWN and report 5 NM southeast. Request ATC clearance to cross the station to join downwind, or as instructed by ATC.

    **From the Southwest:** Fly towards HUMA RESORT, then turn right towards SALVACION. Report 5 NM southeast and request to join final RWY 08, or as instructed by ATC.

    **From the North:** Fly towards West of DUMANPALIT ISLAND and continue towards West of CLUB PARADISE RESORT. Report 5 NM north of the airport and request to join downwind RWY 08, or as instructed by ATC.

    **From the Northeast and East:** Fly towards TARA ISLANDS and continue towards North of MALAWIG POINT. Report 5 NM northeast of the airport and request to join downwind RWY 08, or as instructed by ATC.

=== "RWY 26"

    **From the Southeast:** Fly towards CORON TOWN and report 5 NM southeast. Continue towards the station and request clearance to cross midfield and join downwind RWY 26, or as instructed by ATC.

    **From the Southwest:** Fly towards HUMA RESORT, then turn right towards SALVACION. Report 5 NM southeast and request to join downwind RWY 26, or as instructed by ATC.

    **From the North:** Fly West of DUMANPALIT ISLAND and continue towards West of CLUB PARADISE RESORT. Report 5 NM north of the airport and request to join downwind RWY 26, or as instructed by ATC.

    **From the Northeast and East:** Fly towards TARA ISLANDS and continue towards northeast of MALAWIG POINT. Report 5 NM and join downwind or final RWY 26, or as instructed by ATC.


## Traffic Circuit

!!! warning "Terrain"

    Busuanga is surrounded by high terrain. Fly the circuit accurately and do not exceed the ATZ vertical limit (below 3000 FT).

=== "RWY 08"

    ![RPVV Traffic Circuit RWY 08](../../../assets/img/RPVV%20VFR/Traffic%20Circuit%20RWY%2008.png)

    **Left-hand circuit.** Aircraft at **105 KT or less** fly the inner circuit (1.0 NM from the runway); aircraft at **106 KT or more** fly the outer circuit (2.0 NM).

=== "RWY 26"

    ![RPVV Traffic Circuit RWY 26](../../../assets/img/RPVV%20VFR/Traffic%20Circuit%20RWY%2026.png)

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
    <tr><td style="text-align:center"><strong>CLUB PARADISE RESORT</strong></td><td style="text-align:center">121404N 1200520E</td><td style="text-align:center">6.8</td><td style="text-align:center">N</td><td style="text-align:center">Club Paradise Resort</td></tr>
    <tr><td style="text-align:center"><strong>CORON TOWN</strong></td><td style="text-align:center">115944N 1201229E</td><td style="text-align:center">9.8</td><td style="text-align:center">SE</td><td style="text-align:center">Coron Town Proper</td></tr>
    <tr><td style="text-align:center"><strong>DIWARAN ISLAND</strong></td><td style="text-align:center">120215N 1202124E</td><td style="text-align:center">15.9</td><td style="text-align:center">SE</td><td style="text-align:center">Diwaran Island</td></tr>
    <tr><td style="text-align:center"><strong>DUMANPALIT ISLAND</strong></td><td style="text-align:center">122256N 1200701E</td><td style="text-align:center">15.6</td><td style="text-align:center">N</td><td style="text-align:center">Dumanpalit Island</td></tr>
    <tr><td style="text-align:center"><strong>HUMA RESORT</strong></td><td style="text-align:center">120313N 1195408E</td><td style="text-align:center">12.4</td><td style="text-align:center">SW</td><td style="text-align:center">Huma Island Resort</td></tr>
    <tr><td style="text-align:center"><strong>MALAWIG POINT</strong></td><td style="text-align:center">121131N 1201331E</td><td style="text-align:center">8.4</td><td style="text-align:center">NE</td><td style="text-align:center">Malawig Point</td></tr>
    <tr><td style="text-align:center"><strong>MANGLET ISLAND</strong></td><td style="text-align:center">115849N 1195853E</td><td style="text-align:center">11.0</td><td style="text-align:center">SW</td><td style="text-align:center">Manglet Island</td></tr>
    <tr><td style="text-align:center"><strong>NAPUSCUD ISLAND</strong></td><td style="text-align:center">120901N 1201538E</td><td style="text-align:center">9.5</td><td style="text-align:center">E</td><td style="text-align:center">Napuscud Island</td></tr>
    <tr><td style="text-align:center"><strong>SALVACION</strong></td><td style="text-align:center">120754N 1195603E</td><td style="text-align:center">9.8</td><td style="text-align:center">W</td><td style="text-align:center">Salvacion Town</td></tr>
    <tr><td style="text-align:center"><strong>TARA ISLANDS</strong></td><td style="text-align:center">121703N 1202151E</td><td style="text-align:center">18.3</td><td style="text-align:center">NE</td><td style="text-align:center">Tara Group of Islands</td></tr>
  </tbody>
</table>

*[ATZ]: Aerodrome Traffic Zone
*[CTR]: Control Zone
*[VFR]: Visual Flight Rules
*[RPVV_TWR]: Busuanga Tower
*[ARP]: Aerodrome Reference Point
*[AGL]: Above Ground Level
