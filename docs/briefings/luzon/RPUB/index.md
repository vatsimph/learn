# RPUB - Loakan (Baguio) Airport

<div class="metar-widget" data-icao="RPUB">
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

<div class="metar-loading" id="metar-loading-RPUB">Fetching METAR...</div>
<div class="metar-card" id="metar-card-RPUB" style="display:none;"></div>
</div>

<script>
(function () {
  var ICAO = "RPUB";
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
Loakan Airport (RPUB), also known as Baguio Airport, is a Class 2 principal airport located in Loakan, Baguio City, Benguet. It has a single runway (09/27) and serves domestic passenger flights and general aviation.

- Main Terminal - Domestic Flights

The airport caters to passenger flights and general aviation.

!!! warning "High-elevation mountain airport"

    Baguio sits at **4251 FT** in mountainous terrain, with a short 1566 M runway. Expect reduced aircraft performance (density altitude), terrain on all approaches, and often marginal mountain weather. Plan carefully.

!!! airspace "Airspace"

    - **Baguio ATZ** — 5 NM arc centered on the ARP, surface up to but excluding 2000 FT AGL (Class B). Aerodrome control is provided by **Baguio Tower (RPUB_TWR)**.
    - There is no control zone, terminal area, or approach-control service at Baguio; it is a tower-only aerodrome.
    - **Transition altitude:** not published.

## Charts
<div class="chart-picker" data-icao="RPUB"></div>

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
      <td style="text-align:center"><strong>RPUB_TWR</strong></td>
      <td style="text-align:center">Baguio Tower</td>
      <td style="text-align:center">123.500</td>
      <td style="text-align:center">ATZ SFC - 2000 ft AGL</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>Unicom</strong></td>
      <td style="text-align:center">—</td>
      <td style="text-align:center">121.900</td>
      <td style="text-align:center">When Baguio Tower is offline</td>
    </tr>
  </tbody>
</table>

## Runways

<div markdown="1">
Baguio currently has 1 runway (09/27), 1566 x 36 M, concrete.

Runway 27 is served by a PAPI; runway 09 has no visual glide-slope guidance. There are no approach lights. The runway slopes uphill towards the threshold of runway 27 (THR 09 elevation 4198 FT, THR 27 elevation 4247 FT).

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
    <tr><td style="text-align:center"><strong>09</strong></td><td style="text-align:center">1566</td><td style="text-align:center">1626</td><td style="text-align:center">1566</td><td style="text-align:center">1566</td></tr>
    <tr><td style="text-align:center"><strong>27</strong></td><td style="text-align:center">1566</td><td style="text-align:center">1686</td><td style="text-align:center">1566</td><td style="text-align:center">1566</td></tr>
  </tbody>
</table>

## Clearance

Baguio Tower provides aerodrome control only, and the aerodrome operates VFR. On first contact, give your parking position and aircraft type, and request your departure clearance.

!!! warning

    Radio Checks on first contact are **discouraged**. Be concise on a controlled frequency, and read back your clearance in full.

??? phraseology

    **RP-C123**: Baguio Tower, RP-C123, GA apron, request VFR departure to the west.

    **RPUB_TWR**: RP-C123, cleared VFR departure to the west not above [altitude], runway 27, squawk 12xx.

    **RP-C123**: Cleared VFR departure to the west not above [altitude], runway 27, squawk 12xx, RP-C123.

## Taxi

The apron connects to runway 09/27. Follow any instruction from Baguio Tower and the apron guide lines. With a single short runway, expect to backtrack to the threshold in use.

!!! warning

    Never enter or backtrack the runway until you have been explicitly cleared to do so. Read back any hold short instruction with **"HOLDING SHORT"**.

??? phraseology "Phraseology"

    **CEB123**: Baguio Tower, CEB123, request taxi, runway 27.

    **RPUB_TWR**: CEB123, taxi to holding point runway 27.

    **CEB123**: Taxi to holding point runway 27, CEB123.

## Departure

Baguio has no approach-control service, so Standard Instrument Departures (**SIDs**) or departure instructions are given by **Baguio Tower**. After departure, remain clear of terrain and climb on your cleared routing. After leaving the Tower's frequency it is highly suggested to **monitor Manila Control (CTR)** when one is online for traffic information.

??? phraseology "Phraseology"

    **CEB123**: Baguio Tower, CEB123, ready for departure runway 27.

    **RPUB_TWR**: CEB123, runway 27, cleared for take-off, wind calm.

## Arrival

There is no radar approach service at Baguio. Establish contact with **Baguio Tower** on 123.5 MHZ approaching 15 NM inbound, and establish two-way radio contact by 5 NM. Expect a visual approach.

??? phraseology "Phraseology"

    **CEB122**: Baguio Tower, CEB122, 15 miles east, inbound landing.

    **RPUB_TWR**: CEB122, report 5 miles, runway 27, QNH 1012.

    **CEB122**: Report 5 miles, runway 27, QNH 1012, CEB122.

## VFR Area Chart

![RPUB VFR Area Chart](../../../assets/img/RPUB%20VFR/VFR%20Area%20Chart%20RPUB.png)

The chart shows the published VFR **arrival** (magenta) and **departure** (blue) routes and the visual reporting points around Baguio.

## General Procedures for VFR Flights

The following procedures apply to all VFR flights entering, leaving, operating within or transiting the vicinity of the Baguio ATZ.

1. Departing VFR flights shall contact **Baguio Tower (123.5 MHZ)** for start-up, taxi and take-off clearance, and maintain a listening watch until instructed to leave the frequency or switch to **UNICOM (121.9 MHZ)**.
2. Arriving VFR flights shall contact Baguio Tower approaching **15 NM** inbound, and must establish two-way radio contact by **5 NM**.
3. All ATC instructions and traffic information shall be acknowledged and complied with.
4. Obtain the latest altimeter setting (QNH) from Baguio Tower.
5. Any deviation from the procedures is subject to ATC approval.

## VFR Departures

=== "RWY 09"

    **Northwest Bound:** After airborne, make a straight-out departure, then turn left towards MINES VIEW CONDO. Fly northwestward to BENGUET HIGH, continue towards SLU-SABLAN and proceed to destination or as instructed by ATC.

    **South Bound:** After airborne, make a straight-out departure, then turn right towards West of ITOGON RESORTS. Continue towards West of AMPUCAO DAM and proceed to destination or as instructed by ATC.

=== "RWY 27"

    **Northwest Bound:** After airborne, make a straight-out departure, then turn right towards BENGUET HIGH. Continue towards SLU-SABLAN and proceed to destination or as instructed by ATC.

    **South Bound:** After airborne, make a downwind departure and request clearance to cross midfield or abeam threshold RWY 27 towards West of ITOGON RESORTS. Continue towards West of AMPUCAO DAM and proceed to destination or as instructed by ATC.

## VFR Arrivals

=== "RWY 09"

    **From the Northwest:** Report approaching EPIC MALL. Fly southeastward to GOLDEN HILLS, keeping to the west side of the Bauang-Baguio Road. Continue towards COCA-COLA. Request clearance to join base RWY 09 or proceed as instructed by ATC.

    **From the South:** Report approaching SAN ROQUE DAM. Continue towards DALUPIRIP via East of AMPUCAO DAM, keeping to the west side of the Agno River. Abeam DALUPIRIP, turn left towards East of ITOGON RESORTS. Request clearance to cross midfield or abeam threshold RWY 27 to join downwind RWY 09 or proceed as instructed by ATC.

=== "RWY 27"

    **From the Northwest:** Report approaching EPIC MALL. Fly southeastward to GOLDEN HILLS, keeping to the west side of the Bauang-Baguio Road. Continue towards COCA-COLA. Request clearance to join downwind RWY 27 or proceed as instructed by ATC.

    **From the South:** Report approaching SAN ROQUE DAM. Continue towards DALUPIRIP via East of AMPUCAO DAM, keeping to the west side of the Agno River. Fly northwestward to East of ITOGON RESORTS. Request clearance to join final RWY 27, or to cross midfield to join downwind RWY 27, or proceed as instructed by ATC.


## Traffic Circuit

!!! warning "High-altitude aerodrome and terrain"

    Baguio (Loakan) sits at **4,251 FT** elevation, ringed by terrain above 5,000 FT. True airspeeds and groundspeeds are high for a given indicated speed — fly the circuit accurately and remain within the published pattern.

=== "RWY 09"

    ![RPUB Traffic Circuit RWY 09](../../../assets/img/RPUB%20VFR/Traffic%20Circuit%20RWY%2009.png)

    **Left-hand circuit.** Aircraft at **105 KT or less** fly the inner circuit (0.5 NM from the runway); aircraft at **106 KT or more** fly the outer circuit (2.0 NM). A separate helicopter traffic circuit is published.

=== "RWY 27"

    ![RPUB Traffic Circuit RWY 27](../../../assets/img/RPUB%20VFR/Traffic%20Circuit%20RWY%2027.png)

    **Right-hand circuit.** Aircraft at **105 KT or less** fly the inner circuit (0.5 NM from the runway); aircraft at **106 KT or more** fly the outer circuit (2.0 NM). A separate helicopter traffic circuit is published.

!!! info "Circuit entry and exit"

    - **Arriving aircraft** shall enter the traffic circuit on the **downwind leg at an angle of 45 degrees**.
    - **Departing aircraft** shall follow the traffic circuit and **leave the circuit at an angle of 45 degrees**.

## Helicopter Operations

The helicopter landing/take-off area is at the western end of the runway, **500 FT from threshold RWY 09**. VFR helicopters follow the published helicopter traffic circuit at **5000 FT** (other altitudes subject to ATC approval).

- Except when cleared by Baguio Tower, VFR helicopters shall not take off, land or enter the ATZ when the ceiling is below **1000 FT AGL** or ground visibility is below **1.5 NM**.
- Helicopters departing within 10 NM of Baguio shall contact Baguio Tower on 123.5 MHZ.
- Report to Baguio Tower when clear of final RWY 09/27 after crossing.
- Helicopters in the helicopter circuit do **not** have priority over fixed-wing traffic in the landing sequence.

=== "RWY 09"

    **Departure — North Bound:** After airborne, start a left turn after threshold RWY 27, then join the helicopter traffic circuit.

    **Departure — South Bound:** After airborne, start a right turn after threshold RWY 27. A straight-out departure may be permitted with clearance from Baguio Tower.

    **Arrival:** Report 5 NM to the airport. Request to join the helicopter traffic circuit at 5000 FT, then descend on base leg to final. A straight-in approach from the south via Kennon Road may be permitted with clearance.

=== "RWY 27"

    **Departure — North Bound:** After airborne, start a right turn, then proceed to destination.

    **Departure — South Bound:** After airborne, start a left turn to Kennon Road, then proceed to destination.

    **Arrival:** Report 5 NM to the airport. Request to join the helicopter traffic circuit at 5000 FT, then descend on base leg to final. A straight-in approach from the east may be permitted with clearance.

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
    <tr><td style="text-align:center"><strong>AMPUCAO DAM</strong></td><td style="text-align:center">161408N 1204041E</td><td style="text-align:center">9.0</td><td style="text-align:center">SE</td><td style="text-align:center">Ampucao Dam</td></tr>
    <tr><td style="text-align:center"><strong>BENGUET HIGH</strong></td><td style="text-align:center">162718N 1203422E</td><td style="text-align:center">5.5</td><td style="text-align:center">NW</td><td style="text-align:center">Benguet High School Oval Field</td></tr>
    <tr><td style="text-align:center"><strong>COCA-COLA</strong></td><td style="text-align:center">162547N 1203253E</td><td style="text-align:center">5.2</td><td style="text-align:center">NW</td><td style="text-align:center">Coca-Cola Distribution Center</td></tr>
    <tr><td style="text-align:center"><strong>DALUPIRIP</strong></td><td style="text-align:center">161933N 1204326E</td><td style="text-align:center">6.7</td><td style="text-align:center">SE</td><td style="text-align:center">Barangay Dalupirip</td></tr>
    <tr><td style="text-align:center"><strong>EPIC MALL</strong></td><td style="text-align:center">163151N 1202320E</td><td style="text-align:center">16.2</td><td style="text-align:center">NW</td><td style="text-align:center">Epic Mall, Naguilian</td></tr>
    <tr><td style="text-align:center"><strong>GOLDEN HILLS</strong></td><td style="text-align:center">162651N 1203052E</td><td style="text-align:center">7.4</td><td style="text-align:center">NW</td><td style="text-align:center">Baguio Golden Hills</td></tr>
    <tr><td style="text-align:center"><strong>ITOGON RESORTS</strong></td><td style="text-align:center">162129N 1204031E</td><td style="text-align:center">3.4</td><td style="text-align:center">SE</td><td style="text-align:center">Itogon Mountain View Resorts</td></tr>
    <tr><td style="text-align:center"><strong>MINES VIEW CONDO</strong></td><td style="text-align:center">162511N 1203731E</td><td style="text-align:center">2.7</td><td style="text-align:center">N</td><td style="text-align:center">Mines View Condominium</td></tr>
    <tr><td style="text-align:center"><strong>SAN ROQUE DAM</strong></td><td style="text-align:center">160858N 1204051E</td><td style="text-align:center">13.9</td><td style="text-align:center">SE</td><td style="text-align:center">San Roque Dam</td></tr>
    <tr><td style="text-align:center"><strong>SLU-SABLAN</strong></td><td style="text-align:center">162905N 1203046E</td><td style="text-align:center">9.0</td><td style="text-align:center">NW</td><td style="text-align:center">SLU Centennial Village, Sablan</td></tr>
  </tbody>
</table>

*[ATZ]: Aerodrome Traffic Zone
*[AGL]: Above Ground Level
*[SID]: Standard Instrument Departure
*[CTR]: Control Zone
*[RPUB_TWR]: Baguio Tower
*[VFR]: Visual Flight Rules
*[ARP]: Aerodrome Reference Point
*[UNICOM]: Universal Communications
