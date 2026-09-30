# PHYSICAL_VALUATION_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PHYSICAL_VALUATION_METHOD extends java.lang.Enum< PHYSICAL_VALUATION_METHOD >`

No class-level description documented.

## Constants

- `FLOW_IS_CONSUMED`
- `FLOW_TO_INVENTORY`
- `PARCEL_VALUE_UNTIL_MOVEMENT`
- `PARCEL_VALUE_UNTIL_MOVEMENT_EOD`
- `PHYSICAL_VALUE_UNTIL_CLOSED`
- `PRIOR_VALUE_TO_ZERO`
- `PRIOR_VALUE_TO_ZERO_AND_ROLL_TO_INVENTORY`
- `STANDARD`

## Constructors

None documented.

## Methods

### `values`

```java
public static PHYSICAL_VALUATION_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PHYSICAL_VALUATION_METHOD c : PHYSICAL_VALUATION_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PHYSICAL_VALUATION_METHOD valueOf(java.lang.String name)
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
public static PHYSICAL_VALUATION_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (PHYSICAL_VALUATION_METHOD c : PHYSICAL_VALUATION_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PHYSICAL_VALUATION_METHOD.html`, `PHYSICAL_VALUATION_METHOD_1.html`
