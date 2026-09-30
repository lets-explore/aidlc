# FIXED_OR_FLOAT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum FIXED_OR_FLOAT extends java.lang.Enum< FIXED_OR_FLOAT >`

No class-level description documented.

## Constants

- `FIXED_RATE`
- `FLOAT_RATE`
- `RECOVERY_LEG`

## Constructors

None documented.

## Methods

### `values`

```java
public static FIXED_OR_FLOAT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (FIXED_OR_FLOAT c : FIXED_OR_FLOAT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static FIXED_OR_FLOAT valueOf(java.lang.String name)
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
public static FIXED_OR_FLOAT fromInt(int id)
```

No description documented.

## Source examples

```java
for (FIXED_OR_FLOAT c : FIXED_OR_FLOAT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `FIXED_OR_FLOAT.html`, `FIXED_OR_FLOAT_1.html`
