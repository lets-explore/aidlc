# DELIVERY_EVENT_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DELIVERY_EVENT_FIELD extends java.lang.Enum< DELIVERY_EVENT_FIELD >`

No class-level description documented.

## Constants

- `DE_DATE`
- `DE_EVENT_NUM`
- `DE_IMPACTS_MOVEMENT_DATE_FLAG`
- `DE_IMPACTS_PAYMENT_DATE_FLAG`
- `DE_IMPACTS_PRICING_FLAG`
- `DE_IMPACTS_TICKET_DATE_FLAG`
- `DE_IMPACTS_TRANSFER_DATE_FLAG`
- `DE_LAST_UPDATE`
- `DE_SOURCE_ID`
- `DE_SOURCE_TYPE`
- `DE_STATUS`
- `DE_SYMDATE`
- `DE_TYPE`
- `DE_USER_ID`

## Constructors

None documented.

## Methods

### `values`

```java
public static DELIVERY_EVENT_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DELIVERY_EVENT_FIELD c : DELIVERY_EVENT_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DELIVERY_EVENT_FIELD valueOf(java.lang.String name)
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
public static DELIVERY_EVENT_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (DELIVERY_EVENT_FIELD c : DELIVERY_EVENT_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DELIVERY_EVENT_FIELD.html`, `DELIVERY_EVENT_FIELD_1.html`
