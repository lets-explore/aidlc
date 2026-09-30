# BALANCE_DETAILS_ACTION_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BALANCE_DETAILS_ACTION_ENUM extends java.lang.Enum< BALANCE_DETAILS_ACTION_ENUM >`

No class-level description documented.

## Constants

- `BALANCE_DETAIL_BALANCE`
- `BALANCE_DETAIL_DISCHARGE`
- `BALANCE_DETAIL_FORWARD_SPLIT_INJECTION`
- `BALANCE_DETAIL_FORWARD_SPLIT_INJECTION_TIMESHIFT`
- `BALANCE_DETAIL_FORWARD_SPLIT_WITHDRAWAL`
- `BALANCE_DETAIL_FORWARD_SPLIT_WITHDRAWAL_TIMESHIFT`
- `BALANCE_DETAIL_GAIN`
- `BALANCE_DETAIL_INJECTION`
- `BALANCE_DETAIL_INTERBOOK_INJECTION`
- `BALANCE_DETAIL_INTERBOOK_WITHDRAWAL`
- `BALANCE_DETAIL_LOAD`
- `BALANCE_DETAIL_LOSS`
- `BALANCE_DETAIL_NONE`
- `BALANCE_DETAIL_PAST_SPLIT_INJECTION`
- `BALANCE_DETAIL_PAST_SPLIT_INJECTION_TIMESHIFT`
- `BALANCE_DETAIL_PAST_SPLIT_WITHDRAWAL`
- `BALANCE_DETAIL_PAST_SPLIT_WITHDRAWAL_TIMESHIFT`
- `BALANCE_DETAIL_PLANT_GUAF`
- `BALANCE_DETAIL_PLANT_INLET`
- `BALANCE_DETAIL_PLANT_LUAF`
- `BALANCE_DETAIL_PLANT_TAILGATE`
- `BALANCE_DETAIL_REGRADE_INJECTION`
- `BALANCE_DETAIL_REGRADE_WITHDRAWAL`
- `BALANCE_DETAIL_TIMESHIFT_INJECTION`
- `BALANCE_DETAIL_TIMESHIFT_WITHDRAWAL`
- `BALANCE_DETAIL_WITHDRAWAL`
- `NUM_BALANCE_DETAILS`

## Constructors

None documented.

## Methods

### `values`

```java
public static BALANCE_DETAILS_ACTION_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BALANCE_DETAILS_ACTION_ENUM c : BALANCE_DETAILS_ACTION_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BALANCE_DETAILS_ACTION_ENUM valueOf(java.lang.String name)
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
public static BALANCE_DETAILS_ACTION_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (BALANCE_DETAILS_ACTION_ENUM c : BALANCE_DETAILS_ACTION_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BALANCE_DETAILS_ACTION_ENUM.html`, `BALANCE_DETAILS_ACTION_ENUM_1.html`
