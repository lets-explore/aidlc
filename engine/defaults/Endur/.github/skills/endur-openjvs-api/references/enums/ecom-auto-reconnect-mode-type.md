# ECOM_AUTO_RECONNECT_MODE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ECOM_AUTO_RECONNECT_MODE_TYPE extends java.lang.Enum< ECOM_AUTO_RECONNECT_MODE_TYPE >`

No class-level description documented.

## Constants

- `ECOM_AUTO_RECONNECT_MODE_OFF`
- `ECOM_AUTO_RECONNECT_MODE_ON_DISCONNECT`
- `ECOM_AUTO_RECONNECT_MODE_ON_FAILURE`

## Constructors

None documented.

## Methods

### `values`

```java
public static ECOM_AUTO_RECONNECT_MODE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ECOM_AUTO_RECONNECT_MODE_TYPE c : ECOM_AUTO_RECONNECT_MODE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ECOM_AUTO_RECONNECT_MODE_TYPE valueOf(java.lang.String name)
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
public static ECOM_AUTO_RECONNECT_MODE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ECOM_AUTO_RECONNECT_MODE_TYPE c : ECOM_AUTO_RECONNECT_MODE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ECOM_AUTO_RECONNECT_MODE_TYPE.html`, `ECOM_AUTO_RECONNECT_MODE_TYPE_1.html`
