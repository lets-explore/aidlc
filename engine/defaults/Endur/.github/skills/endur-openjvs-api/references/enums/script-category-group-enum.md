# SCRIPT_CATEGORY_GROUP_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SCRIPT_CATEGORY_GROUP_ENUM extends java.lang.Enum< SCRIPT_CATEGORY_GROUP_ENUM >`

No class-level description documented.

## Constants

- `NUM_SCRIPT_CAT_GROUP`
- `SCRIPT_CAT_GROUP_CRUDE_SCHEDULING`
- `SCRIPT_CAT_GROUP_ENTRIES_DETAILS`
- `SCRIPT_CAT_GROUP_HEDGE_ANALYZER`
- `SCRIPT_CAT_GROUP_NATURAL_GAS_LIQUIDS`
- `SCRIPT_CAT_GROUP_NONE`
- `SCRIPT_CAT_GROUP_OPERATIONS`
- `SCRIPT_CAT_GROUP_OPS_SERVICES`
- `SCRIPT_CAT_GROUP_POWER_SCHEDULING`
- `SCRIPT_CAT_GROUP_PRODUCER_SERVICES`
- `SCRIPT_CAT_GROUP_REAL_TIME_POSITION`
- `SCRIPT_CAT_GROUP_RECONCILIATION`
- `SCRIPT_CAT_GROUP_RISK`
- `SCRIPT_CAT_GROUP_SCHEDULING`
- `SCRIPT_CAT_GROUP_SETTLEMENTS`
- `SCRIPT_CAT_GROUP_TRADE_LISTING`
- `SCRIPT_CAT_GROUP_TRANSACTION`
- `SCRIPT_CAT_GROUP_USER_EXTENSION`
- `SCRIPT_CAT_GROUP_VDESKTOP`

## Constructors

None documented.

## Methods

### `values`

```java
public static SCRIPT_CATEGORY_GROUP_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SCRIPT_CATEGORY_GROUP_ENUM c : SCRIPT_CATEGORY_GROUP_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SCRIPT_CATEGORY_GROUP_ENUM valueOf(java.lang.String name)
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
public static SCRIPT_CATEGORY_GROUP_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (SCRIPT_CATEGORY_GROUP_ENUM c : SCRIPT_CATEGORY_GROUP_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SCRIPT_CATEGORY_GROUP_ENUM.html`, `SCRIPT_CATEGORY_GROUP_ENUM_1.html`
