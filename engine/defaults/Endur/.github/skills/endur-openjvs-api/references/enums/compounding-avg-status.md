# COMPOUNDING_AVG_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum COMPOUNDING_AVG_STATUS extends java.lang.Enum< COMPOUNDING_AVG_STATUS >`

No class-level description documented.

## Constants

- `AVG_ONLY`
- `AVG_THEN_COMP`
- `COMP_AVG_ERROR`
- `COMP_AVG_NONE`
- `COMP_ONLY`
- `COMP_THEN_AVG`

## Constructors

None documented.

## Methods

### `values`

```java
public static COMPOUNDING_AVG_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (COMPOUNDING_AVG_STATUS c : COMPOUNDING_AVG_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static COMPOUNDING_AVG_STATUS valueOf(java.lang.String name)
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
public static COMPOUNDING_AVG_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (COMPOUNDING_AVG_STATUS c : COMPOUNDING_AVG_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `COMPOUNDING_AVG_STATUS.html`, `COMPOUNDING_AVG_STATUS_1.html`
