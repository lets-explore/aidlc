# VOLUME_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum VOLUME_TYPE extends java.lang.Enum< VOLUME_TYPE >`

No class-level description documented.

## Constants

- `VOLUME_TYPE_ACTUAL`
- `VOLUME_TYPE_ALLOCATED`
- `VOLUME_TYPE_BAV`
- `VOLUME_TYPE_BAV_GREATER_THAN_MDQ`
- `VOLUME_TYPE_BAV_OVERRIDE`
- `VOLUME_TYPE_BAV_UP_TO_MDQ`
- `VOLUME_TYPE_BOOKOUT`
- `VOLUME_TYPE_BOOKOUT_PROPOSED`
- `VOLUME_TYPE_CONFIRMED`
- `VOLUME_TYPE_CPTY_CONFIRMED`
- `VOLUME_TYPE_CPTY_CONFIRMED_VOL`
- `VOLUME_TYPE_CPTY_NOMINATED`
- `VOLUME_TYPE_CPTY_NOMINATED_VOL`
- `VOLUME_TYPE_CPTY_PROGNOSIS`
- `VOLUME_TYPE_CURTAILED`
- `VOLUME_TYPE_CUT`
- `VOLUME_TYPE_DAILY_ELECTION`
- `VOLUME_TYPE_DAILY_NOMINATED`
- `VOLUME_TYPE_EXERCISED`
- `VOLUME_TYPE_EXPECTED`
- `VOLUME_TYPE_EXPIRED`
- `VOLUME_TYPE_FOM_ELECT`
- `VOLUME_TYPE_FOM_MAX`
- `VOLUME_TYPE_FOM_MIN`
- `VOLUME_TYPE_FORCE_MAJEURE`
- `VOLUME_TYPE_FORECAST_INTERMEDIATE`
- `VOLUME_TYPE_FORECAST_LONG_TERM`
- `VOLUME_TYPE_FORECAST_SHORT_TERM`
- `VOLUME_TYPE_FORECASTED`
- `VOLUME_TYPE_LOAD_FORECAST`
- `VOLUME_TYPE_MAX_AVAILABLE`
- `VOLUME_TYPE_MDQ`
- `VOLUME_TYPE_MEASURED`
- `VOLUME_TYPE_MEASURED_VOL`
- `VOLUME_TYPE_NOMINATED`
- `VOLUME_TYPE_NONE`
- `VOLUME_TYPE_NUM_TYPES`
- `VOLUME_TYPE_OVERSCHEDULED`
- `VOLUME_TYPE_RECALL`
- `VOLUME_TYPE_REDIRECT`
- `VOLUME_TYPE_RELIABILITY`
- `VOLUME_TYPE_RELINQUISH`
- `VOLUME_TYPE_RELOAD`
- `VOLUME_TYPE_RESALE`
- `VOLUME_TYPE_RESERVED`
- `VOLUME_TYPE_SCHEDULED`
- `VOLUME_TYPE_SCHEDULED_PROPOSED`
- `VOLUME_TYPE_SPARE10`
- `VOLUME_TYPE_SPARE11`
- `VOLUME_TYPE_SPARE12`
- `VOLUME_TYPE_SPARE13`
- `VOLUME_TYPE_SPARE14`
- `VOLUME_TYPE_SPARE15`
- `VOLUME_TYPE_SPARE16`
- `VOLUME_TYPE_SPARE17`
- `VOLUME_TYPE_SPARE18`
- `VOLUME_TYPE_SPARE19`
- `VOLUME_TYPE_SPARE20`
- `VOLUME_TYPE_SPARE21`
- `VOLUME_TYPE_SPARE22`
- `VOLUME_TYPE_SPARE23`
- `VOLUME_TYPE_SPARE24`
- `VOLUME_TYPE_SPARE25`
- `VOLUME_TYPE_SPARE26`
- `VOLUME_TYPE_SPARE27`
- `VOLUME_TYPE_SPARE28`
- `VOLUME_TYPE_SPARE29`
- `VOLUME_TYPE_SPARE30`
- `VOLUME_TYPE_SPARE31`
- `VOLUME_TYPE_SPARE32`
- `VOLUME_TYPE_SPARE5`
- `VOLUME_TYPE_SPARE6`
- `VOLUME_TYPE_SPARE7`
- `VOLUME_TYPE_SPARE8`
- `VOLUME_TYPE_SPARE9`
- `VOLUME_TYPE_TRADING`
- `VOLUME_TYPE_TRADING_DAY_ONE`
- `VOLUME_TYPE_TRAN_SCHEDULE`
- `VOLUME_TYPE_UNSCHEDULED`
- `VOLUME_TYPE_UNVALUED`
- `VOLUME_TYPE_VOLUME_ADJUSTMENT`

## Constructors

None documented.

## Methods

### `values`

```java
public static VOLUME_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (VOLUME_TYPE c : VOLUME_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static VOLUME_TYPE valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static VOLUME_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (VOLUME_TYPE c : VOLUME_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `VOLUME_TYPE.html`, `VOLUME_TYPE_1.html`
