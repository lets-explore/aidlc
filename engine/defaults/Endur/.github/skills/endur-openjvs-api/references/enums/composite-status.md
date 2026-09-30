# COMPOSITE_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum COMPOSITE_STATUS extends java.lang.Enum< COMPOSITE_STATUS >`

No class-level description documented.

## Constants

- `COMPOSITE_STATUS_CANCELLED`
- `COMPOSITE_STATUS_CONFIRMED`
- `COMPOSITE_STATUS_DENIED`
- `COMPOSITE_STATUS_EXPIRED`
- `COMPOSITE_STATUS_FAILED`
- `COMPOSITE_STATUS_IMPLEMENTED`
- `COMPOSITE_STATUS_PENDING`
- `COMPOSITE_STATUS_TEMPLATE`
- `COMPOSITE_STATUS_TERMINATED`
- `COMPOSITE_STATUS_WITHDRAWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static COMPOSITE_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (COMPOSITE_STATUS c : COMPOSITE_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static COMPOSITE_STATUS valueOf(java.lang.String name)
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
public static COMPOSITE_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (COMPOSITE_STATUS c : COMPOSITE_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `COMPOSITE_STATUS.html`, `COMPOSITE_STATUS_1.html`
