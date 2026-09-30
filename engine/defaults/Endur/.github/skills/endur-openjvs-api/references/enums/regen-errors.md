# REGEN_ERRORS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum REGEN_ERRORS extends java.lang.Enum< REGEN_ERRORS >`

No class-level description documented.

## Constants

- `REGEN_FAILED_CFC_LEN_CHANGED`
- `REGEN_FAILED_CFC_TYPES_CHANGED`
- `REGEN_FAILED_INCORRECT_RESET`
- `REGEN_FAILED_INSERTION`
- `REGEN_FAILED_NON_STANDARD`
- `REGEN_FAILED_NUM_LOGICAL_PARAM_CHANGED`
- `REGEN_FAILED_NUM_PARAM_CHANGED`
- `REGEN_FAILED_NUM_PDC_LEN_CHANGED`

## Constructors

None documented.

## Methods

### `values`

```java
public static REGEN_ERRORS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (REGEN_ERRORS c : REGEN_ERRORS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static REGEN_ERRORS valueOf(java.lang.String name)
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
public static REGEN_ERRORS fromInt(int id)
```

No description documented.

## Source examples

```java
for (REGEN_ERRORS c : REGEN_ERRORS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `REGEN_ERRORS.html`, `REGEN_ERRORS_1.html`
