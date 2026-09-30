# DENG_ERROR_CODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DENG_ERROR_CODE extends java.lang.Enum< DENG_ERROR_CODE >`

No class-level description documented.

## Constants

- `ARRAY_BOUNDS_EXCEEDED`
- `INFINITE_LOOP`
- `SEQUENCE_ERROR`
- `STACK_OVERFLOW`
- `STACK_UNDERFLOW`

## Constructors

None documented.

## Methods

### `values`

```java
public static DENG_ERROR_CODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DENG_ERROR_CODE c : DENG_ERROR_CODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DENG_ERROR_CODE valueOf(java.lang.String name)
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
public static DENG_ERROR_CODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (DENG_ERROR_CODE c : DENG_ERROR_CODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DENG_ERROR_CODE.html`, `DENG_ERROR_CODE_1.html`
