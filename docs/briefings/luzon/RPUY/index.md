# AIRAC 2613 December 24, 2026 RPUY - Cauayan Principal Airport

<div class="metar-widget" data-icao="RPUY">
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

<div class="metar-loading" id="metar-loading-RPUY">Fetching METAR...</div>
<div class="metar-card" id="metar-card-RPUY" style="display:none;"></div>
</div>

<script>
(function () {
  var ICAO = "RPUY";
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
Cauayan Airport (RPUY) is a Class 1 principal airport located in Cauayan City, Isabela, approximately 2.5 KM from Cauayan City Hall in the Cagayan Valley. It has a single runway (12/30) and serves domestic passenger flights and general aviation. The aerodrome elevation is **205 FT**.

- Main Terminal - Domestic Flights

The airport caters to passenger flights and general aviation.

!!! airspace "Airspace"

    - **Cauayan ATZ** — circle 5 NM radius centered on the ARP, surface up to but excluding 2000 FT (Class B). Aerodrome control is provided by **Cauayan Tower (RPUY_TWR)**.
    - **Cauayan CTR** — surface up to 9000 FT (Class D). Controlled by **Cauayan Approach (RPUY_APP)**.
    - **Transition altitude:** 11,000 FT.
    - Military training areas **IMTA 3A/3B** lie east of the aerodrome. Aircraft flying east of the station shall maintain vigilance when they are active.

## Charts
<div class="chart-picker" data-icao="RPUY"></div>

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
      <td style="text-align:center"><strong>RPUY_TWR</strong></td>
      <td style="text-align:center">Cauayan Tower</td>
      <td style="text-align:center">122.700</td>
      <td style="text-align:center">ATZ SFC - 2000 ft</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPUY_R_TWR</strong></td>
      <td style="text-align:center">Cauayan Radio</td>
      <td style="text-align:center">122.700</td>
      <td style="text-align:center">Radio service on the tower frequency</td>
    </tr>
    <tr>
      <td style="text-align:center"><strong>RPUY_APP</strong></td>
      <td style="text-align:center">Cauayan Approach</td>
      <td style="text-align:center">125.225</td>
      <td style="text-align:center">Cauayan CTR SFC - 9000 ft</td>
    </tr>
  </tbody>
</table>

!!! info

    The AIP also publishes **118.275 MHZ** (Tower secondary) and **136.025 MHZ** (Ground Control). On the network, expect Cauayan Tower to provide ground services on 122.700 unless told otherwise.

## Runways

<div markdown="1">
Cauayan currently has 1 runway (12/30), 2340 x 45 M, concrete and asphalt.

Both runway ends are served by a PAPI (3.0°, left side) and runway threshold identification lights (RTIL). There are no approach lights or runway centre line lights. Both thresholds are displaced: runway 12 by **117 M** and runway 30 by **329 M**. The runway slopes downhill towards the threshold of runway 12 (THR 12 elevation 182 FT, THR 30 elevation 202 FT).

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
    <tr><td style="text-align:center"><strong>12</strong></td><td style="text-align:center">2340</td><td style="text-align:center">2400</td><td style="text-align:center">2340</td><td style="text-align:center">2223</td></tr>
    <tr><td style="text-align:center"><strong>30</strong></td><td style="text-align:center">2340</td><td style="text-align:center">2400</td><td style="text-align:center">2340</td><td style="text-align:center">2011</td></tr>
  </tbody>
</table>

## Navigation Aids
<table>
  <thead>
    <tr>
      <th style="text-align:center">Aid</th>
      <th style="text-align:center">Ident</th>
      <th style="text-align:center">Frequency</th>
      <th style="text-align:center">Remarks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align:center"><strong>DVOR/DME</strong></td>
      <td style="text-align:center">CUY</td>
      <td style="text-align:center">116.50 / CH112X</td>
      <td style="text-align:center">Coverage: DVOR 90 NM, DME 70 NM</td>
    </tr>
  </tbody>
</table>

## Clearance

On first contact with the controller that will issue your clearance, give
the following information:

- Your parking bay
- Your aircraft type

!!! warning

    Radio Checks on first contact are **discouraged** when building communication with the controller.
    It's best to greet or ask the controller, should you need any help before clearance issuance.

    Be straightforward and concise as possible when communicating within a controlled frequency.

Once you have requested for clearance, the controller will either tell you to standby, or give your clearance on the spot. Clearances include your routing, flight level restrictions, departure instructions and your squawk.

You must read back the clearance in full. Listen carefully to all details that the controller gives you, and if you are unsure about your clearance, **let the controller know.**

??? phraseology

    **CEB123**: Cauayan Tower, CEB123, Bay 1, A-3-2-0, request clearance Manila.

    **RPUY_TWR**: CEB123, cleared Manila, [routing], [SID] RUNWAY 12, Climb [initial level], Squawk 4024.

    **CEB123**: Cleared Manila, [routing], [SID] RUNWAY 12, Climb [initial level], Squawk 4024, CEB123.

## Taxi

The RPUY ramp has **2 parking bays**, both for A320 and lower category aircraft. The ramp connects to runway 12/30 via **Taxiway Alpha** and **Taxiway Bravo**. Follow any instruction from the tower controller / marshaller.

!!! warning

    All **Code C and above** aircraft landing or taking off on runway 12/30 shall make their **180° turn at the end of the runway only**. Expect to backtrack to the threshold in use.

    Never enter or backtrack the runway until you have been explicitly cleared to do so. Read back any hold short instruction with **"HOLDING SHORT"**.

??? phraseology "Phraseology"

    **CEB123**: Cauayan Tower, CEB123, Bay 1, request taxi, runway 12.

    **RPUY_TWR**: CEB123, taxi to holding point runway 12 via Alpha.

    **CEB123**: Taxi to holding point runway 12 via Alpha, CEB123.

## Departure

The departure procedure is decided by an online Approach (**APP**) or En-route Controller (**CTR**). When both are offline, Standard Instrument Departures (**SIDs**) are given by the aerodrome controller (**TWR**). Cauayan's control zone is controlled by **Cauayan Approach** when online, which decides if departures will be given radar vectors or will be following an RNP **SID** (published for both runway 12 and runway 30).

When **APP** or **CTR** is online, after passing 2000 feet or leaving the ATZ, report your passing altitude to **APP** or **CTR**. This is to help them identify you successfully in their radar screens.

??? phraseology "Phraseology"

    **CEB123**: Cauayan Approach, CEB123, passing 2000, climbing [initial level].

    **RPUY_APP**: CEB123, radar identified, continue climb FL150.

## Arrival

When arriving into Cauayan, plan your descent to meet the level restrictions on your STAR. RNP STARs are published for both runways; the only published instrument approach is the **RNP approach to runway 12**. On initial contact with Cauayan Approach (RPUY_APP), report your current level.

??? phraseology "Phraseology"

    **CEB122**: Cauayan Approach, CEB122, FL150.

APP will then issue your arrival clearance including the type of approach to expect to the active runway. APP either gives you radar vectors to final or gives you descent clearances via a STAR.

??? phraseology "Phraseology"

    **RPUY_APP**: CEB122, radar contact, cleared Cauayan, expect RNP approach RWY 12.

    **CEB122**: Cleared Cauayan, expect RNP approach RWY 12, CEB122.

    **RPUY_APP**: CEB122, maintain present heading, descend 5,000, QNH 1012.

    **CEB122**: Maintain present heading, descend 5,000, QNH 1012, CEB122.

!!! warning

    If APP didn't give you any turns after you have passed the last waypoint on your routing, maintain your present heading.

## VFR

VFR arrival and departure routes, the VFR area chart and the visual reporting points for Cauayan are on the [Visual Flight Rules](vfr.md) page.

*[ATZ]: Aerodrome Traffic Zone
*[CTR]: Control Zone
*[SID]: Standard Instrument Departure
*[STAR]: Standard Terminal Arrival Route
*[IMTA]: Military Training Area
*[VFR]: Visual Flight Rules
*[RPUY_TWR]: Cauayan Tower
*[RPUY_R_TWR]: Cauayan Radio
*[RPUY_APP]: Cauayan Approach
