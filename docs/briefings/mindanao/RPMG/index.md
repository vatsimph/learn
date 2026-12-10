# RPMG - Dipolog Airport

<div class="metar-widget" data-icao="RPMG">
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

<div class="metar-loading" id="metar-loading-RPMG">Fetching METAR...</div>
<div class="metar-card" id="metar-card-RPMG" style="display:none;"></div>
</div>

<script>
(function () {
  var ICAO = "RPMG";
  var loadingEl = document.getElementById("metar-loading-" + ICAO);
  var cardEl    = document.getElementById("metar-card-" + ICAO);

  function render(metar) {
    cardEl.innerHTML = '<div class="metar-raw">' + metar + '</div>';
    cardEl.style.display = "";
    loadingEl.style.display = "none";
  }

  function renderError(msg) {
    cardEl.innerHTML = '<div class="metar-raw" style="color:#b71c1c;">' + msg + '</div>';
    cardEl.style.display = "";
    loadingEl.style.display = "none";
  }

  function fetchMetar() {
    fetch("https://metar.vatsim.net/" + ICAO + "?format=json")
      .then(function(r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function(data) {
        if (!data || !data.length || !data[0].metar) {
          renderError("No METAR available for " + ICAO + ".");
          return;
        }
        render(data[0].metar);
      })
      .catch(function(e) {
        renderError(e.message || "Network error.");
      });
  }

  fetchMetar();
  setInterval(fetchMetar, 5000);
})();
</script>

## General
Dipolog Airport (RPMG) is a Class 1 principal airport located 1.5 KM northwest of Dipolog City, Zamboanga del Norte. It has a single runway (02/20) and serves domestic passenger and cargo flights.

- Main Terminal - Domestic Flights

The aerodrome is open **2300 – 0900 UTC**, operates **VFR only** and limits the traffic pattern to **two (2) aircraft at any given time**.

!!! airspace "Airspace"

    - **Dipolog ATZ** — circle 5 NM radius centered on the ARP (083607N 1232031E), surface up to 2000 FT (Class B). Aerodrome control is provided by **Dipolog Tower (RPMG_TWR)**.
    - There is no control zone, terminal area, or approach-control service.
    - **Transition altitude:** not published.

## Charts
<div class="chart-picker" data-icao="RPMG"></div>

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
      <td style="text-align:center"><strong>RPMG_TWR</strong></td>
      <td style="text-align:center">Dipolog Tower</td>
      <td style="text-align:center">123.800</td>
      <td style="text-align:center">ATZ SFC - 2000 FT</td>
    </tr>
  </tbody>
</table>

## Runways

<div markdown="1">
Dipolog has 1 runway (02/20), 2038 x 45 M. The first 125 M at each end is concrete and the rest is asphalt.

Both runways have a PAPI (left, 3.0°). There are no approach lights or runway edge lights. The threshold of runway 20 is displaced by **170 M**, so landing distance on runway 20 is shorter.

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
    <tr><td style="text-align:center"><strong>02</strong></td><td style="text-align:center">2038</td><td style="text-align:center">2098</td><td style="text-align:center">2038</td><td style="text-align:center">2038</td></tr>
    <tr><td style="text-align:center"><strong>20</strong></td><td style="text-align:center">2038</td><td style="text-align:center">2098</td><td style="text-align:center">2038</td><td style="text-align:center">1868</td></tr>
  </tbody>
</table>

## Parking and Taxi

The main apron has two parking bays, both suitable for an A320 or ATR 72. It connects to the runway by the **North** and **South** taxiways.

<table>
  <thead>
    <tr>
      <th style="text-align:center">Bay</th>
      <th style="text-align:center">Aircraft</th>
      <th style="text-align:center">Taxiways</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="text-align:center"><strong>1</strong></td><td style="text-align:center">A320, ATR 72</td><td style="text-align:center">Arrive via North TWY only; depart via North or South TWY</td></tr>
    <tr><td style="text-align:center"><strong>2</strong></td><td style="text-align:center">A320, ATR 72</td><td style="text-align:center">Arrive or depart via North or South TWY</td></tr>
  </tbody>
</table>

- **Arrivals:** while taxiing in, contact Dipolog Tower for your parking bay.
- **Departures:** get Dipolog Tower's approval before push-back or taxiing out under power. Aircraft on bay 2 should follow the taxi-out guide line closely or use maximum steering angle to stay off the shoulders.

!!! warning

    Never enter or backtrack the runway until you have been explicitly cleared to do so. Read back any hold short instruction with **"HOLDING SHORT"**.

## Clearance

Dipolog Tower provides aerodrome control, and the aerodrome operates VFR. On first contact, give your parking bay and aircraft type, and request your departure clearance.

!!! warning

    Radio checks on first contact are **discouraged**. Be concise on a controlled frequency, and read back your clearance in full.

??? phraseology "Phraseology"

    **RP-C123**: Dipolog Tower, RP-C123, bay 2, request VFR departure to the north.

    **RPMG_TWR**: RP-C123, cleared VFR departure to the north not above [altitude], runway 02, squawk 12xx.

    **RP-C123**: Cleared VFR departure to the north not above [altitude], runway 02, squawk 12xx, RP-C123.

??? phraseology "Phraseology (taxi)"

    **CEB123**: Dipolog Tower, CEB123, bay 1, request push-back and start-up.

    **RPMG_TWR**: CEB123, push-back and start-up approved, facing south.

    **CEB123**: Dipolog Tower, CEB123, request taxi.

    **RPMG_TWR**: CEB123, taxi to holding point runway 02 via North taxiway.

    **CEB123**: Taxi to holding point runway 02 via North taxiway, CEB123.

## Departure

There is no approach-control service at Dipolog, so departure instructions are given by **Dipolog Tower**. VFR flights follow the published departure routes below. After leaving the Tower's frequency it is highly suggested to **monitor Manila Control (CTR)** when one is online for traffic information.

??? phraseology "Phraseology"

    **CEB123**: Dipolog Tower, CEB123, ready for departure runway 02.

    **RPMG_TWR**: CEB123, runway 02, cleared for take-off, wind 030 degrees 8 knots.

    **CEB123**: Runway 02, cleared for take-off, CEB123.

## Arrival

There is no radar approach service at Dipolog. Contact **Dipolog Tower** on 123.8 MHZ approaching **25 NM** inbound and stay on the frequency thereafter. Expect a visual approach.

??? phraseology "Phraseology"

    **CEB122**: Dipolog Tower, CEB122, 25 miles north, inbound landing.

    **RPMG_TWR**: CEB122, report 5 miles, runway 02, QNH 1010.

    **CEB122**: Report 5 miles, runway 02, QNH 1010, CEB122.

## VFR Area Chart

![RPMG VFR Area Chart](../../../assets/img/RPMG%20VFR/VFR%20Area%20Chart%20RPMG.png)

The chart shows the published VFR **arrival** (magenta) and **departure** (blue) routes and the visual reporting points around Dipolog.

## General Procedures for VFR Flights

The following procedures apply to all VFR flights entering, leaving or operating within the Dipolog ATZ.

1. Departing VFR flights shall keep a listening watch on **Dipolog Tower (123.8 MHZ)** until **25 NM**.
2. Arriving VFR flights shall contact Dipolog Tower approaching **25 NM** inbound and stay on the frequency thereafter.
3. All ATC instructions and traffic information shall be acknowledged and complied with.
4. Any deviation from the procedures is subject to ATC approval.
5. No more than **two (2) aircraft** may be in the traffic pattern at any given time.

## VFR Departures

=== "RWY 02"

    **North and Northwest Bound:** Make a straight-out departure towards TAGOLO POINT. Report 5 NM or abeam DAKAK. Continue towards the west side of SELINOG. Report abeam SELINOG and proceed to destination.

    **East, Northeast and Southeast Bound:** After airborne, make a right turn towards BALIANGAO. Report approaching south of SIBUTAD. Report approaching BALIANGAO and proceed to destination.

    **South and Southwest Bound:** After airborne, make a left turn for a downwind departure. Request to cross final approach RWY 20. Report over KATIPUNAN TOWN. Report south of MANUKAN and proceed to destination.

=== "RWY 20"

    **North and Northwest Bound:** Make a right turn after airborne and continue climbing for a downwind departure towards TAGOLO POINT. Report 5 NM or abeam DAKAK. Continue towards the west side of SELINOG. Report abeam SELINOG and proceed to destination.

    **East, Northeast and Southeast Bound:** Make a right climbing turn for a downwind departure. Request clearance to cross overhead the station. Continue climbing towards the south of BALIANGAO. Report approaching south of SIBUTAD. Report approaching south of BALIANGAO and proceed to destination.

    **South and Southwest Bound:** Make a straight-out departure. Report over KATIPUNAN TOWN. Report south of MANUKAN and proceed to destination.

## VFR Arrivals

=== "RWY 02"

    **From the North and Northwest:** Report approaching 25 NM. Fly east of ALIGUAY. Report 5 NM and request to join downwind RWY 02 or proceed as instructed by ATC.

    **From the East, Northeast and Southeast:** Report approaching north of BALIANGAO (enter over water). Continue towards north of SAWANG. Request to cross final approach RWY 20 to join downwind RWY 02 and proceed as instructed by ATC. Report 5 NM.

    **From the South and Southwest:** Report over north of MANUKAN (enter over water). Follow the coastline and report north of DOHINUB. Report 5 NM. Request to join final approach RWY 02 or proceed as instructed by ATC.

=== "RWY 20"

    **From the North and Northwest:** Report approaching 25 NM. Fly and report east of ALIGUAY. Report 5 NM and request to join right base RWY 20 or proceed as instructed by ATC.

    **From the East, Northeast and Southeast:** Report approaching north of BALIANGAO (enter over water). Continue towards north of SAWANG. Request a straight-in approach for RWY 20 and proceed as instructed by ATC. Report abeam DAKAK (5 NM).

    **From the South and Southwest:** Report abeam north of MANUKAN (enter over water). Follow the coastline and report north of DOHINUB. Report 5 NM. Request to join downwind RWY 20 or proceed as instructed by ATC.

## Helicopter Operations

![RPMG Helicopter Route Chart](../../../assets/img/RPMG%20VFR/Helicopter%20Route%20Chart%20RPMG.png)

- Helicopters operating on the east side of the station shall advise Dipolog Tower when ready for take-off, and give their departure time once airborne.
- Except when cleared, VFR helicopters shall not enter, take off or land within the Dipolog ATZ when the ceiling is below **500 FT** or ground visibility is below **1.5 KM**.
- Outside controlled airspace, VFR helicopters may fly with flight visibility below 1.5 KM if they stay clear of cloud with the ground or water in sight, at a speed that gives time to see and avoid other traffic and obstacles.
- Helicopter departures are treated as VFR fixed-wing departures until 5 NM, or until the helicopter joins a transit route towards its destination.
- A helicopter is treated as a fixed-wing aircraft once instructed to join the traffic circuit.

=== "Transit"

    **Northwest to Northeast:** Request clearance to cross final approach RWY 20. When approved, cross via CANLUCANI ROAD (6.5 NM) at **300 FT AGL or below** and fly towards DAKAK. If the destination is inside the ATZ, advise entering the ATZ and report on the ground; otherwise report when landed or 5 NM outbound.

    **East to Northwest:** Contact Dipolog Tower entering the ATZ. Approaching the Dapitan Gulf, request clearance to cross final approach RWY 20. When approved, cross via CANLUCANI ROAD (6.5 NM) at **300 FT AGL or below**. Report 10 NM outbound.

    **Southwest to Southeast:** Request clearance to cross final approach RWY 02. When approved, cross via KATIPUNAN TOWN (6 NM) at **300 FT AGL or below**. Report on the ground if the destination is inside the ATZ, or report 5 NM outbound.

    **Southeast to Southwest:** Request clearance to cross final approach RWY 02. When approved, cross via KATIPUNAN TOWN (6 NM) at **300 FT AGL or below**. Report 10 NM outbound.

=== "Arrival"

    **From the East and Northeast (DAKAK or DAPITAN TOWN):** Advise Dipolog Tower when ready for take-off and give your departure time once airborne. Proceed towards the Dapitan Gulf.

    - *Landing RWY 02:* request to cross final approach RWY 20. When approved, cross via CANLUCANI ROAD (6.5 NM) and join downwind RWY 02.
    - *Landing RWY 20:* request a straight-in approach RWY 20 or proceed as instructed.

    **From the Southwest:** Follow the VFR fixed-wing arrival procedures from the southwest.

    **From the Southeast (Dipolog Town or Piñan Town):** Report approaching KATIPUNAN TOWN (6 NM).

    - *Landing RWY 02:* request a straight-in approach via KATIPUNAN TOWN or proceed as instructed.
    - *Landing RWY 20:* request to cross final approach RWY 02. When approved, cross at or below **300 FT** via KATIPUNAN TOWN, then request to join downwind RWY 20 or proceed as instructed.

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
    <tr><td style="text-align:center"><strong>ALIGUAY</strong></td><td style="text-align:center">084444N 1231320E</td><td style="text-align:center">11.2</td><td style="text-align:center">NW</td><td style="text-align:center">Aliguay Island</td></tr>
    <tr><td style="text-align:center"><strong>BALIANGAO</strong></td><td style="text-align:center">084008N 1233556E</td><td style="text-align:center">15.8</td><td style="text-align:center">NE</td><td style="text-align:center">La Esperanza Resort, along Baliangao coastline</td></tr>
    <tr><td style="text-align:center"><strong>DAKAK</strong></td><td style="text-align:center">084143N 1232336E</td><td style="text-align:center">6.4</td><td style="text-align:center">N</td><td style="text-align:center">Dakak Park and Beach Resort</td></tr>
    <tr><td style="text-align:center"><strong>DAPITAN TOWN</strong></td><td style="text-align:center">083924N 1232518E</td><td style="text-align:center">5.8</td><td style="text-align:center">NE</td><td style="text-align:center">Dapitan Town Oval Plaza</td></tr>
    <tr><td style="text-align:center"><strong>DOHINUB</strong></td><td style="text-align:center">083154N 1231151E</td><td style="text-align:center">9.5</td><td style="text-align:center">SW</td><td style="text-align:center">Dohinub River mouth</td></tr>
    <tr><td style="text-align:center"><strong>KATIPUNAN TOWN</strong></td><td style="text-align:center">083046N 1231705E</td><td style="text-align:center">6.3</td><td style="text-align:center">S</td><td style="text-align:center">Katipunan Town Gymnasium</td></tr>
    <tr><td style="text-align:center"><strong>MANUKAN</strong></td><td style="text-align:center">083058N 1230539E</td><td style="text-align:center">15.7</td><td style="text-align:center">SW</td><td style="text-align:center">Manukan Town Hall</td></tr>
    <tr><td style="text-align:center"><strong>SAWANG</strong></td><td style="text-align:center">084148N 1232956E</td><td style="text-align:center">10.9</td><td style="text-align:center">NE</td><td style="text-align:center">Sawang, Sibutad Point</td></tr>
    <tr><td style="text-align:center"><strong>SELINOG</strong></td><td style="text-align:center">085114N 1232501E</td><td style="text-align:center">15.7</td><td style="text-align:center">N</td><td style="text-align:center">Selinog Island</td></tr>
    <tr><td style="text-align:center"><strong>SIBUTAD</strong></td><td style="text-align:center">083644N 1232849E</td><td style="text-align:center">8.3</td><td style="text-align:center">E</td><td style="text-align:center">Sibutad Town Plaza</td></tr>
    <tr><td style="text-align:center"><strong>TAGOLO POINT</strong></td><td style="text-align:center">084335N 1232247E</td><td style="text-align:center">7.8</td><td style="text-align:center">N</td><td style="text-align:center">Tag-ulo Lighthouse</td></tr>
  </tbody>
</table>

*[ATZ]: Aerodrome Traffic Zone
*[AGL]: Above Ground Level
*[CTR]: Control Zone
*[RPMG_TWR]: Dipolog Tower
*[VFR]: Visual Flight Rules
*[ARP]: Aerodrome Reference Point
*[PAPI]: Precision Approach Path Indicator
*[TWY]: Taxiway
*[UTC]: Coordinated Universal Time
