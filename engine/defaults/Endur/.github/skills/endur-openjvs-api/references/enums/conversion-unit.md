# CONVERSION_UNIT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CONVERSION_UNIT extends java.lang.Enum< CONVERSION_UNIT >`

No class-level description documented.

## Constants

- `CONVERSION_UNIT_API`
- `CONVERSION_UNIT_NONE`
- `CONVERSION_UNIT_SG`
- `NUM_CONVERSION_UNITS`

## Constructors

None documented.

## Methods

### `values`

```java
public static CONVERSION_UNIT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CONVERSION_UNIT c : CONVERSION_UNIT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CONVERSION_UNIT valueOf(java.lang.String name)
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
public static CONVERSION_UNIT fromInt(int id)
```

No description documented.

## Source examples

```java
for (CONVERSION_UNIT c : CONVERSION_UNIT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CONVERSION_UNIT.html`, `CONVERSION_UNIT_1.html`
