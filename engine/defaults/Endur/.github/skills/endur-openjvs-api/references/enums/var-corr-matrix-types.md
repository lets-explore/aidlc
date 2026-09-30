# VAR_CORR_MATRIX_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum VAR_CORR_MATRIX_TYPES extends java.lang.Enum< VAR_CORR_MATRIX_TYPES >`

No class-level description documented.

## Constants

- `VAR_CORR_MATRIX_FULL_LOOKUP`
- `VAR_CORR_MATRIX_PERFECT_CORR`
- `VAR_CORR_MATRIX_UNCORRELATED`
- `VAR_NUM_CORR_MATRIX_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static VAR_CORR_MATRIX_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (VAR_CORR_MATRIX_TYPES c : VAR_CORR_MATRIX_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static VAR_CORR_MATRIX_TYPES valueOf(java.lang.String name)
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
public static VAR_CORR_MATRIX_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (VAR_CORR_MATRIX_TYPES c : VAR_CORR_MATRIX_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `VAR_CORR_MATRIX_TYPES.html`, `VAR_CORR_MATRIX_TYPES_1.html`
