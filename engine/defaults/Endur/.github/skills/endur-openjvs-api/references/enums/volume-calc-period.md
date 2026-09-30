# VOLUME_CALC_PERIOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum VOLUME_CALC_PERIOD extends java.lang.Enum< VOLUME_CALC_PERIOD >`

No class-level description documented.

## Constants

- `VOLUME_CALC_PERIOD_COMMITMENT`
- `VOLUME_CALC_PERIOD_CONTRACT`
- `VOLUME_CALC_PERIOD_DAILY`
- `VOLUME_CALC_PERIOD_DELIVERY_TICKET`
- `VOLUME_CALC_PERIOD_HOURLY`
- `VOLUME_CALC_PERIOD_MONTHLY`
- `VOLUME_CALC_PERIOD_NONE`
- `VOLUME_CALC_PERIOD_ONE_TIME`
- `VOLUME_CALC_PERIOD_PARCEL`
- `VOLUME_CALC_PERIOD_PARCEL_GROUP`
- `VOLUME_CALC_PERIOD_PARCEL_TEMPLATE`
- `VOLUME_CALC_PERIOD_QUARTERLY`
- `VOLUME_CALC_PERIOD_TICKET`
- `VOLUME_CALC_PERIOD_WEEKLY`
- `VOLUME_CALC_PERIOD_YEARLY`

## Constructors

None documented.

## Methods

### `values`

```java
public static VOLUME_CALC_PERIOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (VOLUME_CALC_PERIOD c : VOLUME_CALC_PERIOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static VOLUME_CALC_PERIOD valueOf(java.lang.String name)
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
public static VOLUME_CALC_PERIOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (VOLUME_CALC_PERIOD c : VOLUME_CALC_PERIOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `VOLUME_CALC_PERIOD.html`, `VOLUME_CALC_PERIOD_1.html`
