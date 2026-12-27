# CPDLC Procedures – Manila FIR

## Overview

Automatic Dependent Surveillance – Contract / Controller–Pilot Data Link Communications (ADS-C/CPDLC) services are available to **FANS 1/A capable aircraft** operating on designated air routes within the Manila FIR.

## Data Link Airspace and Routes

| Sector | Routes                            | Primary Comms | Secondary Comms |
| ------ | --------------------------------- | ------------- | --------------- |
| East   | A582, A590, G578, M501, G467      | CPDLC         | VHF             |
| North  | A583                              | VHF           | CPDLC           |
| South  | P515, R337, A339, B462, B473      | VHF           | —               |
| West   | N892, L625, L628, M772, M765, W17 | VHF           | —               |

> In airspace where both VHF voice and CPDLC are available, flight crew **should use VHF** as the primary means of communication.
!!! warning "Warning"

    There are areas within the FIR where Controllers and Pilots will not hear each other due to radio wave propagation

## Log On Procedures

### When to Log On

An AFN (ATS Facilities Notification) log on is required when:

- The aircraft is **preparing for departure**
- The aircraft will **enter a data link area** from a non-data link area
- **Instructed by ATC** (e.g. following a failed data link transfer)

### Manila ACC Log On Details

- **Log On Address:** `RPHI`,`RPHX`,`RPHC`,`RPHN` or `RPHS`
- Log on **prior to departing RPLL**, or **10–25 minutes before entering Manila FIR**

### Log On Requirements

- Ensure all **flight-specific information** in the aircraft system matches the filed flight plan exactly to avoid automatic rejection.
- Pilots unable to establish a data link connection shall **inform ATC on VHF**.

## ADS-C / CPDLC Operating Procedures

- Aircraft with an ADS-C/CPDLC connection to RPHI shall **send an ADS position report upon entering the FIR boundary**.
- **Response medium must match the initiating medium:** respond to CPDLC via CPDLC; respond to voice via voice.
- If there is any doubt about message intent or ambiguity, **seek clarification via voice communication**.
- **Read back for ATC clearances/instructions issued via CPDLC is not required.**

## Message Handling

### Downlink Message Responses

| Response   | Meaning                                                                                              |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| **WILCO**  | Pilot will fully comply with the clearance/instruction                                               |
| **UNABLE** | Negative response to a clearance request (applies to all elements of a multi-element request)        |
| **AFFIRM** | Appropriate response to an uplinked negotiation request (e.g. *CAN YOU ACCEPT [altitude] AT [time]*) |

> **ROGER** and **AFFIRM** are **not** appropriate responses to a clearance request. The controller must approve by sending an uplink containing the actual clearance.

### Message Content Rules

- A CPDLC downlink message should **not contain more than one clearance request** to avoid ambiguity.
- Clearances and clearance requests shall use **pre-formatted message elements**.
- **Free text** shall only be used when no appropriate pre-formatted element exists; standard ICAO phraseology and abbreviations apply.

## CPDLC Connection Transfer and End of Service

### Transfer from RPHI to Next Data Authority

1. RPHI sends an uplink — *CONTACT [unit name] [frequency]* — **10 minutes before the FIR boundary**.
2. After receiving **WILCO** from the pilot, RPHI sends *CPDLC TERMINATED*.
3. Avionics downlinks a **DISCONNECT** message.

## Data Link Service Failure

### CPDLC Connection Failure

If a CPDLC dialogue is interrupted, the controller shall **recommence the entire dialogue by voice**.

**Phraseology:**

| Speaker                     | Message                                                                |
| --------------------------- | ---------------------------------------------------------------------- |
| **Manila Control**          | *CPDLC FAILURE. DISCONNECT CPDLC THEN LOG ON TO [facility designator]* |
| **Aircraft**                | *ROGER*                                                                |

### Unplanned Data Link Shutdown

**Phraseology to all affected aircraft:**

| Speaker                     | Message                                                           |
| --------------------------- | ----------------------------------------------------------------- |
| **Manila Control**          | *ALL STATIONS CPDLC FAILURE. DISCONNECT CPDLC. CONTINUE ON VOICE* |
| **Aircraft**                | *ROGER*                                                           |

### Planned Data Link Shutdown

**Pre-shutdown CPDLC message / voice phraseology:**

| Speaker                     | Message                                                         |
| --------------------------- | --------------------------------------------------------------- |
| **Manila Control**          | *CPDLC WILL BE SHUT DOWN. DISCONNECT CPDLC. CONTINUE ON VOICE.* |
| **Aircraft**                | *ROGER*                                                         |

> The controller may also provide the voice frequency operationally.

### Resumption of Data Link Operations

| Speaker                     | Message                                                    |
| --------------------------- | ---------------------------------------------------------- |
| **Manila Control**          | *[ALL STATIONS] RESUME NORMAL CPDLC and ADS-C OPERATIONS.* |
| **Aircraft**                | *LOG ON [facility designation]*                            |

## Phraseology

As **Manila Control**, you may issue IFR en-route clearances, level changes and speed instructions.

### IFR Clearances and Level Assignments

- Always include the **flight level** in clearances.
- Apply the **FLAS** when assigning initial levels to departing or overflying traffic.
- Confirm **RVSM status** when necessary before assigning **FL290 – FL410**.

| Instruction              | Phraseology                                                                 |
| ------------------------ | --------------------------------------------------------------------------- |
| Climb                    | *CLIMB FLIGHT LEVEL [XXX]*                                                  |
| Descend                  | *DESCEND FLIGHT LEVEL [XXX]*                                                |
| Maintain                 | *MAINTAIN FLIGHT LEVEL [XXX]*                                               |
| Climb with restriction   | *CLIMB TO FLIGHT LEVEL [XXX], CROSS [FIX] AT OR ABOVE FLIGHT LEVEL [YYY]*   |
| Descend with restriction | *DESCEND TO FLIGHT LEVEL [XXX], CROSS [FIX] AT OR BELOW FLIGHT LEVEL [YYY]* |
| Speed control            | *[REDUCE / INCREASE] SPEED TO [XXX] KNOTS*                                  |
| Mach number              | *MAINTAIN MACH [X DECIMAL XX]*                                              |
| Resume normal speed      | *RESUME NORMAL SPEED*                                                       |

### Direct Routing and Heading Instructions

| Instruction             | Phraseology                                   |
| ----------------------- | --------------------------------------------- |
| Proceed direct          | *DIRECT [FIX]*                                |
| Fly heading             | *FLY HEADING [XXX]*                           |
| Turn left/right heading | *TURN [LEFT / RIGHT], FLY HEADING [XXX]*      |
| Resume route            | *RESUME OWN NAVIGATION, PROCEED DIRECT [FIX]* |

### Handoffs and Frequency Changes

Use these when transferring an aircraft to the next controlling unit, whether an adjacent sector or an adjacent FIR.

| Instruction                | Phraseology                                |
| -------------------------- | ------------------------------------------ |
| Handoff to next sector/FIR | *CONTACT [UNIT CALLSIGN] [FREQUENCY]*      |
| No ATC beyond Manila FIR   | *NO FURTHER ATC, MONITOR ADVISORY 122.800* |
| Position report reminder   | *REPORT REACHING [FIX]*                    |
| Report leaving level       | *REPORT LEAVING FLIGHT LEVEL [XXX]*        |
| Report reaching level      | *REPORT REACHING FLIGHT LEVEL [XXX]*       |

### Non-RVSM Aircraft

| Instruction                | Phraseology                                                                                         |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| Confirm RVSM status        | *CONFIRM RVSM APPROVED*                                                                             |
| Controller approves        | *CLIMB TO FLIGHT LEVEL [XXX NON RVSM]*                                                              |
| Pilot reads back           | *CLIMB TO FLIGHT LEVEL [XXX], NEGATIVE RVSM*                                                        |
| Unable clearance into RVSM | *UNABLE CLEARANCE INTO RVSM AIRSPACE, MAINTAIN [or DESCEND / CLIMB TO] FLIGHT LEVEL [XXX NON RVSM]* |

See [Reduced Vertical Separation Minima](rvsm.md) for the separation standards.

### CPDLC / ADS-C Position Reports

For failures, shutdowns and resuming operations, see [Data Link Service Failure](#data-link-service-failure).

| Instruction             | Phraseology                                       |
| ----------------------- | ------------------------------------------------- |
| Distance report (to)    | *REPORT DISTANCE TO [POSITION]*                   |
| Distance report (from)  | *REPORT DISTANCE FROM [POSITION]*                 |
| Position report failure | *NEGATIVE RADAR CONTACT. MAINTAIN OWN SEPARATION* |

### In-Flight Contingency and Weather Deviation

| Instruction                | Phraseology                                                                       |
| -------------------------- | --------------------------------------------------------------------------------- |
| Deviation approved         | *DEVIATION [L / R] OF ROUTE APPROVED*                                             |
| Offset approved            | *LATERAL OFFSET [1 OR 2] NM RIGHT OF CENTERLINE APPROVED*                         |
| Unable deviation (traffic) | *UNABLE DEVIATION, TRAFFIC IS [position, altitude, direction], ADVISE INTENTIONS* |
| Return to centerline       | *RETURN TO CENTERLINE WHEN ABLE*                                                  |

*[FLAS]: Flight Level Allocation Scheme
*[RVSM]: Reduced Vertical Separation Minima
*[AFN]: ATS Facilities Notification
