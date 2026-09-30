# ABACUS_UPDATE_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ABACUS_UPDATE_TYPE_ENUM extends java.lang.Enum< ABACUS_UPDATE_TYPE_ENUM >`

No class-level description documented.

## Constants

- `AU_CFLOW_TYPE_UPDATE`
- `AU_DATE_SEQUENCE_UPDATE`
- `AU_GAS_PHYS_CONNECTION_UPDATE`
- `AU_GAS_PHYS_CRITERIA_UPDATE`
- `AU_GAS_PHYS_LOC_TYPE_UPDATE`
- `AU_GAS_PHYS_LOCATION_UPDATE`
- `AU_GAS_PHYS_PIPELINE_UPDATE`
- `AU_GAS_PHYS_POSITION_UPDATE`
- `AU_GAS_PHYS_RATE_UPDATE`
- `AU_GAS_PHYS_VAL_ADJ_SCHED_UPDATE`
- `AU_GAS_PHYS_VALUE_POOL_UPDATE`
- `AU_GAS_PHYS_ZONES_UPDATE`
- `AU_GEOGRAPHIC_LOCATION_UPDATE`
- `AU_HISTORICAL_FX_RATES`
- `AU_INDEX_DEF_UPDATE`
- `AU_INDEX_HIST_UPDATE`
- `AU_INDEX_HOURLY_HIST_UPDATE`
- `AU_INDEX_LOCATION_UPDATE`
- `AU_INDEX_MKTD_UPDATE`
- `AU_INDEX_SUBGROUP_UPDATE`
- `AU_INSTRUMENT_INSERT`
- `AU_MISC_POS_UPDATE`
- `AU_NOMINATION_INSERT`
- `AU_PARTY_DETAIL_UPDATE`
- `AU_PERPETUAL_POS_UPDATE`
- `AU_PERSONNEL_UPDATE`
- `AU_PORTFOLIO_UPDATE`
- `AU_PUBLICATION_UPDATE`
- `AU_REF_SOURCE_UPDATE`
- `AU_SERVICE_TYPE_UPDATE`
- `AU_SHARED_POS_UPDATE`
- `AU_STATIC_TABLE_UPDATE`
- `AU_TRANSACTION_INSERT`
- `NUM_AU_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static ABACUS_UPDATE_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ABACUS_UPDATE_TYPE_ENUM c : ABACUS_UPDATE_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ABACUS_UPDATE_TYPE_ENUM valueOf(java.lang.String name)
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
public static ABACUS_UPDATE_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (ABACUS_UPDATE_TYPE_ENUM c : ABACUS_UPDATE_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ABACUS_UPDATE_TYPE_ENUM.html`
