# PAYMENT_FUNCTION_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PAYMENT_FUNCTION_ENUM extends java.lang.Enum< PAYMENT_FUNCTION_ENUM >`

No class-level description documented.

## Constants

- `PAYMENT_FUNCTION_AVG`
- `PAYMENT_FUNCTION_BARRIER_CALL`
- `PAYMENT_FUNCTION_BARRIER_PUT`
- `PAYMENT_FUNCTION_CALL`
- `PAYMENT_FUNCTION_EXPIRY_BARRIER_CALL`
- `PAYMENT_FUNCTION_EXPIRY_BARRIER_PUT`
- `PAYMENT_FUNCTION_FORMULA`
- `PAYMENT_FUNCTION_MAX`
- `PAYMENT_FUNCTION_MIN`
- `PAYMENT_FUNCTION_PUT`
- `PAYMENT_FUNCTION_SUM`

## Constructors

None documented.

## Methods

### `values`

```java
public static PAYMENT_FUNCTION_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PAYMENT_FUNCTION_ENUM c : PAYMENT_FUNCTION_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PAYMENT_FUNCTION_ENUM valueOf(java.lang.String name)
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
public static PAYMENT_FUNCTION_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (PAYMENT_FUNCTION_ENUM c : PAYMENT_FUNCTION_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PAYMENT_FUNCTION_ENUM.html`, `PAYMENT_FUNCTION_ENUM_1.html`
