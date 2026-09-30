# CARGO_STATUS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CARGO_STATUS_ENUM extends java.lang.Enum< CARGO_STATUS_ENUM >`

No class-level description documented.

## Constants

- `CARGO_STATUS_DELETED`
- `CARGO_STATUS_MATURED`
- `CARGO_STATUS_PENDING`
- `NUM_CARGO_STATUS`

## Constructors

None documented.

## Methods

### `values`

```java
public static CARGO_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CARGO_STATUS_ENUM c : CARGO_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CARGO_STATUS_ENUM valueOf(java.lang.String name)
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
public static CARGO_STATUS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (CARGO_STATUS_ENUM c : CARGO_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CARGO_STATUS_ENUM.html`, `CARGO_STATUS_ENUM_1.html`
