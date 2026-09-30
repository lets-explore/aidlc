# TRANSPORT_CLASS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRANSPORT_CLASS_ENUM extends java.lang.Enum< TRANSPORT_CLASS_ENUM >`

No class-level description documented.

## Constants

- `NUM_TRANSPORT_CLASS`
- `TRANSPORT_CLASS_BARGE`
- `TRANSPORT_CLASS_BATCH_PIPELINE`
- `TRANSPORT_CLASS_DEFAULT`
- `TRANSPORT_CLASS_FUNGIBLE_PIPELINE`
- `TRANSPORT_CLASS_NONE`
- `TRANSPORT_CLASS_PIPELINE`
- `TRANSPORT_CLASS_RAIL`
- `TRANSPORT_CLASS_TBD`
- `TRANSPORT_CLASS_TRUCK`
- `TRANSPORT_CLASS_UNKNOWN`
- `TRANSPORT_CLASS_VESSEL`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRANSPORT_CLASS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRANSPORT_CLASS_ENUM c : TRANSPORT_CLASS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRANSPORT_CLASS_ENUM valueOf(java.lang.String name)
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
public static TRANSPORT_CLASS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRANSPORT_CLASS_ENUM c : TRANSPORT_CLASS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRANSPORT_CLASS_ENUM.html`, `TRANSPORT_CLASS_ENUM_1.html`
