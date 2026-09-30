# BUYOUT_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BUYOUT_STATUS extends java.lang.Enum< BUYOUT_STATUS >`

No class-level description documented.

## Constants

- `BUYOUT_STATUS_ACTIVE`
- `BUYOUT_STATUS_INACTIVE`
- `NUM_BUYOUT_STATUS`

## Constructors

None documented.

## Methods

### `values`

```java
public static BUYOUT_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BUYOUT_STATUS c : BUYOUT_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BUYOUT_STATUS valueOf(java.lang.String name)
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
public static BUYOUT_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (BUYOUT_STATUS c : BUYOUT_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BUYOUT_STATUS.html`, `BUYOUT_STATUS_1.html`
