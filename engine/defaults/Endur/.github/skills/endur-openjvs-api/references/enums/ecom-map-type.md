# ECOM_MAP_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ECOM_MAP_TYPE extends java.lang.Enum< ECOM_MAP_TYPE >`

No class-level description documented.

## Constants

- `ECOM_MAP_ADV_LISTENER`
- `ECOM_MAP_CM_LISTENER`
- `ECOM_MAP_DIRECT_CONNECT_LISTENER`
- `ECOM_MAP_IO`
- `ECOM_MAP_IS_PROXY_LISTENER`
- `ECOM_MAP_LISTENER`
- `ECOM_MAP_LISTENER_ALL`
- `ECOM_MAP_RPC_LISTENER`
- `ECOM_MAP_SIGNAL`
- `ECOM_MAP_TIMER`
- `ECOM_MAP_TIMER_ONCE`
- `ECOM_MAP_USE_PROXY_ADV_LISTENER`
- `ECOM_MAP_USE_PROXY_LISTENER`

## Constructors

None documented.

## Methods

### `values`

```java
public static ECOM_MAP_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ECOM_MAP_TYPE c : ECOM_MAP_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ECOM_MAP_TYPE valueOf(java.lang.String name)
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
public static ECOM_MAP_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ECOM_MAP_TYPE c : ECOM_MAP_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ECOM_MAP_TYPE.html`, `ECOM_MAP_TYPE_1.html`
