# CORP_ACTION_CLASS_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CORP_ACTION_CLASS_TYPE_ENUM extends java.lang.Enum< CORP_ACTION_CLASS_TYPE_ENUM >`

No class-level description documented.

## Constants

- `CORP_ACTION_CLASS_TYPE_CAPITAL_CHANGE`
- `CORP_ACTION_CLASS_TYPE_CORPORATE_EVENTS`
- `CORP_ACTION_CLASS_TYPE_DEAL_PARTY_EVENTS`
- `CORP_ACTION_CLASS_TYPE_DISTRIBUTION`
- `CORP_ACTION_CLASS_TYPE_INDEX_REBALANCING_EVENTS`
- `CORP_ACTION_CLASS_TYPE_MARKET_DISRUPTION_EVENTS`
- `CORP_ACTION_CLASS_TYPE_MISCELLANEOUS_EVENTS`
- `CORP_ACTION_CLASS_TYPE_REFERENCE_EVENTS`

## Constructors

None documented.

## Methods

### `values`

```java
public static CORP_ACTION_CLASS_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CORP_ACTION_CLASS_TYPE_ENUM c : CORP_ACTION_CLASS_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CORP_ACTION_CLASS_TYPE_ENUM valueOf(java.lang.String name)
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
public static CORP_ACTION_CLASS_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (CORP_ACTION_CLASS_TYPE_ENUM c : CORP_ACTION_CLASS_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CORP_ACTION_CLASS_TYPE_ENUM.html`, `CORP_ACTION_CLASS_TYPE_ENUM_1.html`
