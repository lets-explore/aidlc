# IMBALANCE_PERIOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IMBALANCE_PERIOD extends java.lang.Enum< IMBALANCE_PERIOD >`

No class-level description documented.

## Constants

- `IMBALANCE_PERIOD_CONTRACT`
- `IMBALANCE_PERIOD_DAILY`
- `IMBALANCE_PERIOD_HOURLY`
- `IMBALANCE_PERIOD_MONTHLY`
- `IMBALANCE_PERIOD_NONE`
- `IMBALANCE_PERIOD_YEARLY`

## Constructors

None documented.

## Methods

### `values`

```java
public static IMBALANCE_PERIOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IMBALANCE_PERIOD c : IMBALANCE_PERIOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IMBALANCE_PERIOD valueOf(java.lang.String name)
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
public static IMBALANCE_PERIOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (IMBALANCE_PERIOD c : IMBALANCE_PERIOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IMBALANCE_PERIOD.html`, `IMBALANCE_PERIOD_1.html`
