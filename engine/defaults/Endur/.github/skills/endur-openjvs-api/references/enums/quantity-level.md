# QUANTITY_LEVEL

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum QUANTITY_LEVEL extends java.lang.Enum< QUANTITY_LEVEL >`

No class-level description documented.

## Constants

- `QUANTITY_LEVEL_CONSISTENT_UNIT`
- `QUANTITY_LEVEL_CONTRACT`
- `QUANTITY_LEVEL_PRODUCT`

## Constructors

None documented.

## Methods

### `values`

```java
public static QUANTITY_LEVEL [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (QUANTITY_LEVEL c : QUANTITY_LEVEL.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static QUANTITY_LEVEL valueOf(java.lang.String name)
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
public static QUANTITY_LEVEL fromInt(int id)
```

No description documented.

## Source examples

```java
for (QUANTITY_LEVEL c : QUANTITY_LEVEL.values()) System.out.println(c);
```

## Provenance

Embedded pages: `QUANTITY_LEVEL.html`, `QUANTITY_LEVEL_1.html`
