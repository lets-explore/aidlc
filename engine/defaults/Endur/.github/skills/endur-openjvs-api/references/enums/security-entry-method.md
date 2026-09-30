# SECURITY_ENTRY_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SECURITY_ENTRY_METHOD extends java.lang.Enum< SECURITY_ENTRY_METHOD >`

No class-level description documented.

## Constants

- `SEM_DISCOUNT_MARGIN`
- `SEM_PRICE`
- `SEM_TRADING_MARGIN`
- `SEM_YIELD`

## Constructors

None documented.

## Methods

### `values`

```java
public static SECURITY_ENTRY_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SECURITY_ENTRY_METHOD c : SECURITY_ENTRY_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SECURITY_ENTRY_METHOD valueOf(java.lang.String name)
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
public static SECURITY_ENTRY_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (SECURITY_ENTRY_METHOD c : SECURITY_ENTRY_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SECURITY_ENTRY_METHOD.html`, `SECURITY_ENTRY_METHOD_1.html`
