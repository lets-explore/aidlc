# STORAGE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum STORAGE_TYPE extends java.lang.Enum< STORAGE_TYPE >`

No class-level description documented.

## Constants

- `STORAGE_TYPE_AVG_BALANCE`
- `STORAGE_TYPE_BALANCE`
- `STORAGE_TYPE_GROSS`
- `STORAGE_TYPE_GROSS_INJECT`
- `STORAGE_TYPE_GROSS_NEGATIVE_ADJUSTMENT`
- `STORAGE_TYPE_GROSS_POSITIVE_ADJUSTMENT`
- `STORAGE_TYPE_GROSS_WITHDRAW`
- `STORAGE_TYPE_INJ_RATCHET_POINT`
- `STORAGE_TYPE_LEASE_MAX_MIN_CON`
- `STORAGE_TYPE_LEASE_MAX_MIN_OPS`
- `STORAGE_TYPE_LIQUID_MAX_MIN_CON`
- `STORAGE_TYPE_LIQUID_MAX_MIN_OPS`
- `STORAGE_TYPE_MAX_BALANCE`
- `STORAGE_TYPE_MIN_BALANCE`
- `STORAGE_TYPE_NET`
- `STORAGE_TYPE_NET_INJECT`
- `STORAGE_TYPE_NET_NEGATIVE_ADJUSTMENT`
- `STORAGE_TYPE_NET_POSITIVE_ADJUSTMENT`
- `STORAGE_TYPE_NET_WITHDRAW`
- `STORAGE_TYPE_TARGET_MAX_MIN_OPS`
- `STORAGE_TYPE_TOTAL_DAILY_BALANCE`
- `STORAGE_TYPE_WTH_RATCHET_POINT`

## Constructors

None documented.

## Methods

### `values`

```java
public static STORAGE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (STORAGE_TYPE c : STORAGE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static STORAGE_TYPE valueOf(java.lang.String name)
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
public static STORAGE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (STORAGE_TYPE c : STORAGE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `STORAGE_TYPE.html`, `STORAGE_TYPE_1.html`
