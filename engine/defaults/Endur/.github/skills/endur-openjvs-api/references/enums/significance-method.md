# SIGNIFICANCE_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SIGNIFICANCE_METHOD extends java.lang.Enum< SIGNIFICANCE_METHOD >`

No class-level description documented.

## Constants

- `SIGNIFICANCE_METHOD_100`
- `SIGNIFICANCE_METHOD_ALWAYS`
- `SIGNIFICANCE_METHOD_GE_10`
- `SIGNIFICANCE_METHOD_NEVER`

## Constructors

None documented.

## Methods

### `values`

```java
public static SIGNIFICANCE_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SIGNIFICANCE_METHOD c : SIGNIFICANCE_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SIGNIFICANCE_METHOD valueOf(java.lang.String name)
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
public static SIGNIFICANCE_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (SIGNIFICANCE_METHOD c : SIGNIFICANCE_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SIGNIFICANCE_METHOD.html`, `SIGNIFICANCE_METHOD_1.html`
