# COMM_INV_VIEW_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum COMM_INV_VIEW_TYPES extends java.lang.Enum< COMM_INV_VIEW_TYPES >`

No class-level description documented.

## Constants

- `COMM_INV_VIEW_TYPE_EOD`
- `COMM_INV_VIEW_TYPE_INTRA_DAY`

## Constructors

None documented.

## Methods

### `values`

```java
public static COMM_INV_VIEW_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (COMM_INV_VIEW_TYPES c : COMM_INV_VIEW_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static COMM_INV_VIEW_TYPES valueOf(java.lang.String name)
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
public static COMM_INV_VIEW_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (COMM_INV_VIEW_TYPES c : COMM_INV_VIEW_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `COMM_INV_VIEW_TYPES.html`, `COMM_INV_VIEW_TYPES_1.html`
