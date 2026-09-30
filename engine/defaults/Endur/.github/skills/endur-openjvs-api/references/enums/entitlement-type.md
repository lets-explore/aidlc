# ENTITLEMENT_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENTITLEMENT_TYPE extends java.lang.Enum< ENTITLEMENT_TYPE >`

No class-level description documented.

## Constants

- `ENTITLEMENT_TYPE_AVG_BALANCE`
- `ENTITLEMENT_TYPE_BALANCE`
- `ENTITLEMENT_TYPE_CONTRACT_LEVEL`
- `ENTITLEMENT_TYPE_DELIVERY`
- `ENTITLEMENT_TYPE_GROSS_INJECT`
- `ENTITLEMENT_TYPE_GROSS_WITHDRAW`
- `ENTITLEMENT_TYPE_MAX_BALANCE`
- `ENTITLEMENT_TYPE_MAX_DAILY_INJECT_QTY`
- `ENTITLEMENT_TYPE_MAX_DAILY_QTY`
- `ENTITLEMENT_TYPE_MAX_DAILY_WITHDRAW_QTY`
- `ENTITLEMENT_TYPE_MAX_MONTHLY_INJECT_QTY`
- `ENTITLEMENT_TYPE_MAX_MONTHLY_WITHDRAW_QTY`
- `ENTITLEMENT_TYPE_MAX_STORAGE_QTY`
- `ENTITLEMENT_TYPE_MIN_BALANCE`
- `ENTITLEMENT_TYPE_NET_INJECT`
- `ENTITLEMENT_TYPE_NET_RECEIPT`
- `ENTITLEMENT_TYPE_NET_WITHDRAW`
- `ENTITLEMENT_TYPE_PATH`
- `ENTITLEMENT_TYPE_RECEIPT`
- `ENTITLEMENT_TYPE_TOTAL_DAILY_BALANCE`
- `ENTITLEMENT_TYPE_TRIP_ENTITLEMENT`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENTITLEMENT_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENTITLEMENT_TYPE c : ENTITLEMENT_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENTITLEMENT_TYPE valueOf(java.lang.String name)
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
public static ENTITLEMENT_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENTITLEMENT_TYPE c : ENTITLEMENT_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENTITLEMENT_TYPE.html`, `ENTITLEMENT_TYPE_1.html`
