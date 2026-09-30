# PARTY_FUNCTION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PARTY_FUNCTION_TYPE extends java.lang.Enum< PARTY_FUNCTION_TYPE >`

No class-level description documented.

## Constants

- `AGENCY_ACTIVITIES`
- `CARRIER_PARTY`
- `CLEARING_BROKING_PARTY`
- `CLEARINGHOUSE_PARTY`
- `EXCH_PIT_PARTY`
- `EXECUTION_BROKING_PARTY`
- `GUARANTOR_PARTY`
- `HOLDING_PARTY`
- `INTERNAL_SCHEDULING`
- `INTERNAL_SCHEDULING_OFFSET_DELIVERY`
- `INTERNAL_TRADING_PARTY`
- `ISSUER_PARTY`
- `NUM_PARTY_FUNCTION`
- `OFFICE_PARTY`
- `OPERATOR_PARTY`
- `OTC_BROKING_PARTY`
- `OTC_CLEARING_BROKING_PARTY`
- `PASS_THRU_PARTY`
- `PF_NA`
- `REFERENCE_ENTITY_PARTY`
- `SETTLEMENT_PARTY`
- `TAX_JURISDICTION_PARTY`
- `TRADING_PARTY`
- `TRANSMISSION_PROVIDER_PARTY`
- `UNDERWRITER_PARTY`

## Constructors

None documented.

## Methods

### `values`

```java
public static PARTY_FUNCTION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PARTY_FUNCTION_TYPE c : PARTY_FUNCTION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PARTY_FUNCTION_TYPE valueOf(java.lang.String name)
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
public static PARTY_FUNCTION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (PARTY_FUNCTION_TYPE c : PARTY_FUNCTION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PARTY_FUNCTION_TYPE.html`, `PARTY_FUNCTION_TYPE_1.html`
