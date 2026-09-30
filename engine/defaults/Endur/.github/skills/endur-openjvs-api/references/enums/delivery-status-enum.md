# DELIVERY_STATUS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DELIVERY_STATUS_ENUM extends java.lang.Enum< DELIVERY_STATUS_ENUM >`

No class-level description documented.

## Constants

- `DELIVERY_STATUS_APPROVED`
- `DELIVERY_STATUS_CANCELLED`
- `DELIVERY_STATUS_COMPLETED`
- `DELIVERY_STATUS_DELETED`
- `DELIVERY_STATUS_NEW`
- `DELIVERY_STATUS_NOMINATED`
- `DELIVERY_STATUS_PENDING`
- `DELIVERY_STATUS_PENDING_FAILED`
- `DELIVERY_STATUS_REJECTED`
- `DELIVERY_STATUS_SUBMITTED`
- `DELIVERY_STATUS_VALIDATED`
- `NUM_DELIVERY_STATUS`

## Constructors

None documented.

## Methods

### `values`

```java
public static DELIVERY_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DELIVERY_STATUS_ENUM c : DELIVERY_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DELIVERY_STATUS_ENUM valueOf(java.lang.String name)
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
public static DELIVERY_STATUS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (DELIVERY_STATUS_ENUM c : DELIVERY_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DELIVERY_STATUS_ENUM.html`, `DELIVERY_STATUS_ENUM_1.html`
