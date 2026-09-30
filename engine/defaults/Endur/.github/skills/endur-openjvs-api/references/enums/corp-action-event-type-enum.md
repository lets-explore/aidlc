# CORP_ACTION_EVENT_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CORP_ACTION_EVENT_TYPE_ENUM extends java.lang.Enum< CORP_ACTION_EVENT_TYPE_ENUM >`

No class-level description documented.

## Constants

- `CORP_ACTION_EVENT_TYPE_ABSORBED_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_ACQUIRED_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_BANKRUPTCY_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_BONUS_ISSUE`
- `CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND`
- `CORP_ACTION_EVENT_TYPE_CEASED_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_DEMERGER_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_DISSOLVED_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_DPM_ADJUSTMENT`
- `CORP_ACTION_EVENT_TYPE_EARLY_CLOSURE`
- `CORP_ACTION_EVENT_TYPE_EXCHANGE_DISRUPTION`
- `CORP_ACTION_EVENT_TYPE_IDX_COMPONENT_ADDITION`
- `CORP_ACTION_EVENT_TYPE_IDX_COMPONENT_ADJUSTMENT`
- `CORP_ACTION_EVENT_TYPE_IDX_COMPONENT_DELETION`
- `CORP_ACTION_EVENT_TYPE_IDX_DIVISOR_ADJUSTMENT`
- `CORP_ACTION_EVENT_TYPE_IDX_REBASE`
- `CORP_ACTION_EVENT_TYPE_MERGER`
- `CORP_ACTION_EVENT_TYPE_MERGER_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_RENAMED_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_RESTRUCTURED_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_REVERSE_STOCK_SPLIT`
- `CORP_ACTION_EVENT_TYPE_RIGHTS_ISSUE`
- `CORP_ACTION_EVENT_TYPE_SOLD_REFERENCE`
- `CORP_ACTION_EVENT_TYPE_SPIN_OFF`
- `CORP_ACTION_EVENT_TYPE_STOCK_DIVIDEND`
- `CORP_ACTION_EVENT_TYPE_STOCK_SPLIT`
- `CORP_ACTION_EVENT_TYPE_TENDER`
- `CORP_ACTION_EVENT_TYPE_TRADING_DISRUPTION`

## Constructors

None documented.

## Methods

### `values`

```java
public static CORP_ACTION_EVENT_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CORP_ACTION_EVENT_TYPE_ENUM c : CORP_ACTION_EVENT_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CORP_ACTION_EVENT_TYPE_ENUM valueOf(java.lang.String name)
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
public static CORP_ACTION_EVENT_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (CORP_ACTION_EVENT_TYPE_ENUM c : CORP_ACTION_EVENT_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CORP_ACTION_EVENT_TYPE_ENUM.html`, `CORP_ACTION_EVENT_TYPE_ENUM_1.html`
