# OLF_RETURN_CODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OLF_RETURN_CODE extends java.lang.Enum< OLF_RETURN_CODE >`

Specifies an OLF error return code. Specifies an OLF error return code

## Constants

- `OLF_RETURN_APP_FAILURE`
- `OLF_RETURN_APP_UNSUPPORTED`
- `OLF_RETURN_FATAL_ERROR`
- `OLF_RETURN_INVALID_ARG`
- `OLF_RETURN_RETRYABLE_ERROR`
- `OLF_RETURN_SUCCEED`

## Constructors

None documented.

## Methods

### `values`

```java
public static OLF_RETURN_CODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OLF_RETURN_CODE c : OLF_RETURN_CODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OLF_RETURN_CODE valueOf(java.lang.String name)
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
public static OLF_RETURN_CODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (OLF_RETURN_CODE c : OLF_RETURN_CODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OLF_RETURN_CODE.html`, `OLF_RETURN_CODE_1.html`
