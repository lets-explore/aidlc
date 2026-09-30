# MCVAR_DECOMP_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum MCVAR_DECOMP_METHOD extends java.lang.Enum< MCVAR_DECOMP_METHOD >`

No class-level description documented.

## Constants

- `MCVAR_DECOMP_METHOD_CHOLESKY`
- `MCVAR_DECOMP_METHOD_EIGENVALUE`
- `MCVAR_DECOMP_METHOD_SINGULAR_VALUE`
- `NUM_MCVAR_DECOMP_METHOD`

## Constructors

None documented.

## Methods

### `values`

```java
public static MCVAR_DECOMP_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MCVAR_DECOMP_METHOD c : MCVAR_DECOMP_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MCVAR_DECOMP_METHOD valueOf(java.lang.String name)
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
public static MCVAR_DECOMP_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (MCVAR_DECOMP_METHOD c : MCVAR_DECOMP_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MCVAR_DECOMP_METHOD.html`, `MCVAR_DECOMP_METHOD_1.html`
