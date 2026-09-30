# SCENARIO_TARGET_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SCENARIO_TARGET_TYPE extends java.lang.Enum< SCENARIO_TARGET_TYPE >`

No class-level description documented.

## Constants

- `ACCRUE_THRU`
- `COMMODITY_INVENTORY_VIEW`
- `DELTA_SHIFT`
- `EURO_CONVERSION`
- `EXTENSION_CONFIGURATION`
- `HORIZON_DATE`
- `INDEX`
- `INDEX_EFFECTIVE`
- `INDEX_INHERITANCE`
- `INDEX_OUTPUT`
- `INDEX_PARENT_MAP`
- `MARKET_PX_INDEX`
- `NUM_SCENARIO_TARGET_TYPE`
- `OUTPUT_DELTA_SHIFT`
- `PRICING_MODEL`
- `PRIOR_SCENARIO_RESULT_SET`
- `RESULT_CALCULATOR`
- `SCEN_CORR_VEGA_SHIFT`
- `SCEN_CORRELATION`
- `SCEN_RESULT`
- `SCEN_VOL_INPUT`
- `SPOT_FX`
- `UNFIX_RESETS`
- `USER_DEF_EXT`
- `VAL_INDEX`
- `VALUE_AT_RISK`
- `VEGA_SHIFT`
- `VOLATILITY`
- `VOLUMETRIC_SENS`

## Constructors

None documented.

## Methods

### `values`

```java
public static SCENARIO_TARGET_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SCENARIO_TARGET_TYPE c : SCENARIO_TARGET_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SCENARIO_TARGET_TYPE valueOf(java.lang.String name)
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
public static SCENARIO_TARGET_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (SCENARIO_TARGET_TYPE c : SCENARIO_TARGET_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SCENARIO_TARGET_TYPE.html`, `SCENARIO_TARGET_TYPE_1.html`
