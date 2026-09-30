# STORAGE_ACCOUNTING_METHOD_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum STORAGE_ACCOUNTING_METHOD_ENUM extends java.lang.Enum< STORAGE_ACCOUNTING_METHOD_ENUM >`

No class-level description documented.

## Constants

- `STORAGE_ACCOUNTING_METHOD_BALANCE_PER_PARCEL`
- `STORAGE_ACCOUNTING_METHOD_FIFO`
- `STORAGE_ACCOUNTING_METHOD_FIFO_ACROSS_STRATEGY`
- `STORAGE_ACCOUNTING_METHOD_FIFO_WITHIN_STRATEGY`
- `STORAGE_ACCOUNTING_METHOD_NONE`

## Constructors

None documented.

## Methods

### `values`

```java
public static STORAGE_ACCOUNTING_METHOD_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (STORAGE_ACCOUNTING_METHOD_ENUM c : STORAGE_ACCOUNTING_METHOD_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static STORAGE_ACCOUNTING_METHOD_ENUM valueOf(java.lang.String name)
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
public static STORAGE_ACCOUNTING_METHOD_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (STORAGE_ACCOUNTING_METHOD_ENUM c : STORAGE_ACCOUNTING_METHOD_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `STORAGE_ACCOUNTING_METHOD_ENUM.html`, `STORAGE_ACCOUNTING_METHOD_ENUM_1.html`
