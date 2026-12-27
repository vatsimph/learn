---
date: 2026-12-27
slug: airac-2613
categories:
  - AIRAC Updates
tags:
  - RPUY
  - RPMY
  - RPLK
  - RPLS
  - RPUN
  - RPUT
  - RPVM
  - RPMR
  - RPSN
---

# AIRAC 2613

| Cycle             | AIRAC 2613                                   |
| ----------------- | -------------------------------------------- |
| **Effective**     | 2026-12-24                                   |
| **Applicable To** | All pilots and controllers                   |
| **Source**        | AIRAC AIP AMDT 008/26 and sector file 2613/1 |

<!-- more -->

## Upadate

| Where                                           | What changed                                                                           | Who it affects        |
| ----------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------- |
| **Cauayan (RPUY)**                              | Class D control zone, Tower and Approach, RNP SIDs, STARs and approach, VFR area chart | Everyone              |
| **Laguindingan (RPMY)**                         | Approach is now **122.300**; taxiways **A** and **B**                                  | Everyone              |
| **Bicol (RPLK)**                                | RNP charts for both runways, VFR area chart                                            | Pilots                |
| **Tuguegarao (RPUT)**                           | RNP approaches to both runways, VFR area chart                                         | Pilots                |
| **Sangley (RPLS), Naga (RPUN), Tambler (RPMR)** | VFR area charts                                                                        | VFR pilots            |
| **Mactan (RPVM)**                               | VFR helicopter chart                                                                   | Helicopters           |
| **Manila FIR (RPHI)**                           | IMTA 3 split into **3A** and **3B**, larger IMTA 4                                     | Traffic east of Luzon |

!!! tip "Before you connect"

    - **Pilots:** check that your navigation data is on cycle **2613**. On an older cycle the new Cauayan procedures won't be in your FMC.
    - **Controllers:** update to the **2613** sector file.

---

## Cauayan (RPUY)

### Airspace and positions

Cauayan now has a **Class D** control zone, looked after by Cauayan Approach. VFR flights need two-way radio contact and a clearance before they enter it.

| Airspace                      | Class | Vertical limits           | Controlled by               | Frequency   |
| ----------------------------- | ----- | ------------------------- | --------------------------- | ----------- |
| **Cauayan ATZ** (5 NM radius) | B     | Surface to below 2,000 ft | Cauayan Tower (RPUY_TWR)    | **122.700** |
| **Cauayan CTR**               | D     | Surface to 9,000 ft       | Cauayan Approach (RPUY_APP) | **125.225** |

The transition altitude is 11,000 ft and the transition level is FL130.

### Departures

On every SID, climb on the runway course and start the turn at 1,000 ft.

| SID         | Runway | Route                             | Cross at or above | Climb gradient |
| ----------- | ------ | --------------------------------- | ----------------- | -------------- |
| **LAGAN2A** | 12     | Left turn, LAGAN                  | LAGAN 4,000 ft    | -              |
| **LAMUT2A** | 12     | Right turn, ASONA - LAMUT         | LAMUT 9,000 ft    | 3.9%           |
| **TANOZ2A** | 12     | Right turn, FLORI - APPOL - TANOZ | TANOZ 9,000 ft    | 3.8%           |
| **LAGAN2B** | 30     | Right turn, LAGAN                 | LAGAN 4,000 ft    | -              |
| **LAMUT2B** | 30     | Left turn, MOLYN - LAMUT          | LAMUT 9,000 ft    | 4.4%           |
| **TANOZ2B** | 30     | Left turn, KYARA - APPOL - TANOZ  | TANOZ 9,000 ft    | 3.6%           |

!!! warning "Check your climb"

    The LAMUT and TANOZ departures need more than the standard 3.3% climb. If you can't make the gradient, tell ATC before you depart.

### Arrivals

| STAR        | Runway | Route                         | Cross at or above                              |
| ----------- | ------ | ----------------------------- | ---------------------------------------------- |
| **QIRIN1A** | 12     | QIRIN - DUKEB                 | DUKEB 3,000 ft                                 |
| **TANOZ1A** | 12     | TANOZ - APPOL - KYARA - ASONA | TANOZ 9,000 ft, APPOL 6,000 ft, ASONA 4,000 ft |
| **QIRIN1B** | 30     | QIRIN - ENSIR - KABNI         | KABNI 3,000 ft                                 |
| **TANOZ1B** | 30     | TANOZ - APPOL - FLORI - NESIM | TANOZ 9,000 ft, APPOL 6,000 ft, NESIM 4,000 ft |

TANOZ is also a new point on airway **W1**, between Cabanatuan (CAB) and Cauayan (CUY).

### RNP approach to runway 12

The runway 12 STARs end where this approach begins: QIRIN1A at **DUKEB** and TANOZ1A at **ASONA**.

| Item                      | Value                                                                                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Final approach course** | 127°                                                                                                       |
| **Final approach fix**    | UY12B at 2,000 ft, 5.6 NM from the threshold                                                               |
| **Descent angle**         | 3.0°                                                                                                       |
| **LNAV/VNAV OCA (OCH)**   | 440 (258) ft for categories A and B, 490 (308) ft for C and D                                              |
| **LNAV OCA (OCH)**        | 590 (408) ft                                                                                               |
| **Speed limit**           | 250 kt at DUKEB and ASONA, 230 kt in the holds                                                             |
| **Missed approach**       | Climb on course 127°. At 1,000 ft turn right direct to ASONA and hold at 4,000 ft, or as instructed by ATC |

LNAV/VNAV with baro-VNAV is not authorised below +10 °C. There is no RNP approach to runway 30.

### Open the new charts

<div class="chart-picker" data-icao="RPUY" data-charts="641 642 643 644 645"></div>

??? note "VFR area chart: arrival and departure routes"

    ![Cauayan VFR area chart, with the reporting points, the arrival and departure routes and IMTA 3A and 3B to the east](../../assets/img/RPUY%20VFR/VFR%20Area%20Chart%20RPUY.png)

[All Cauayan charts](../../briefings/charts.md?icao=RPUY){ .md-button } [Cauayan briefing](../../briefings/luzon/RPUY/index.md){ .md-button } [Cauayan VFR](../../briefings/luzon/RPUY/vfr.md){ .md-button }

---

## Laguindingan (RPMY)

| Position     | Old     | New         |
| ------------ | ------- | ----------- |
| **RPMY_APP** | 125.500 | **122.300** |

The AIP keeps 125.500 as the secondary approach frequency. Laguindingan Tower stays on 122.600.

- **VFR arrivals:** call Laguindingan Approach on 122.300 when you enter the TMA, or Laguindingan Tower by 15 NM from the airport.
- **On the ground:** taxiways **A** and **B** now join the apron to the runway. Both are 27 m wide, with blue edge lights.

[Laguindingan charts](../../briefings/charts.md?icao=RPMY){ .md-button } [Laguindingan briefing](../../briefings/mindanao/RPMY/index.md){ .md-button }

---

## New charts

### VFR area charts

| Aerodrome             | Open                                                                                               |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| **Cauayan (RPUY)**    | [VFR briefing](../../briefings/luzon/RPUY/vfr.md)                                                  |
| **Bicol (RPLK)**      | [VFR briefing](../../briefings/luzon/RPLK/vfr.md)                                                  |
| **Naga (RPUN)**       | [Chart](../../briefings/charts.md?icao=RPUN), [VFR briefing](../../briefings/luzon/RPUN/vfr.md)    |
| **Tuguegarao (RPUT)** | [Chart](../../briefings/charts.md?icao=RPUT), [VFR briefing](../../briefings/luzon/RPUT/vfr.md)    |
| **Sangley (RPLS)**    | [Chart](../../briefings/charts.md?icao=RPLS)                                                       |
| **Tambler (RPMR)**    | [Chart](../../briefings/charts.md?icao=RPMR), [VFR briefing](../../briefings/mindanao/RPMR/vfr.md) |

Mactan (RPVM) also has a new VFR helicopter chart.

### Bicol (RPLK)

RNP SIDs, STARs and approaches for runways 05 and 23, circuit charts and the Bicol TMA chart.

<div class="chart-picker" data-icao="RPLK" data-charts="631 632 633 634 635 636 637 638 639 640"></div>

### Tuguegarao (RPUT)

RNP approaches to runways 17 and 35.

<div class="chart-picker" data-icao="RPUT" data-charts="589 590"></div>

### Ubay (RPSN)

Aerodrome information. VFR only, light aircraft only.

<div class="chart-picker" data-icao="RPSN" data-charts="648"></div>

---

## Military training areas

| Area        | Before           | Now                   |
| ----------- | ---------------- | --------------------- |
| **IMTA 3**  | Surface to FL300 | Replaced by 3A and 3B |
| **IMTA 3A** | -                | 10,000 ft to FL280    |
| **IMTA 3B** | -                | Surface to FL280      |


## For controllers: sector file 2613

### New and reworked positions

| Position                          | Change                                                                    | Frequency |
| --------------------------------- | ------------------------------------------------------------------------- | --------- |
| **RPVV_TWR** (Busuanga)           | New, with ground layout and VFR procedures                                | 126.700   |
| **RPMG_TWR** (Dipolog)            | New, replaces the Radio on 122.100, with ground layout and VFR procedures | 123.800   |
| **RPNS_TWR** (Siargao)            | New, with ground layout and VFR procedures                                | 127.100   |
| **RPMP_TWR** (Pagadian)           | Radio becomes Tower                                                       | 122.000   |
| **RPUT_R_TWR** (Tuguegarao Radio) | Was 122.800                                                               | 122.805   |
| **RPUB, RPLS, RPVE**              | Reworked                                                                  | No change |

### Profiles

| Profile                   | Opens                                  |
| ------------------------- | -------------------------------------- |
| **Cauayan CTR.prf** (new) | RPUY Tower, RPUY Approach and RPUT FSS |
| **NonTMA.prf** (new)      | RPUB, RPVV, RPMP and RPMG Towers       |

### Mactan radar vector departures

All four RPVM runways now have **RDV** departures:
**RDVxBOHOL**.

### Also changed

- **IMTA 4** no longer has set hours, so it always shows as active.
- **Runway headings:** RPMY 09/27 is now 087°/267°, and RPVK 05/23 is 051°/231°.