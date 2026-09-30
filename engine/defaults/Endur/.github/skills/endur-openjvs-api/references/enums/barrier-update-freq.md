# BARRIER_UPDATE_FREQ

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BARRIER_UPDATE_FREQ extends java.lang.Enum< BARRIER_UPDATE_FREQ >`

No class-level description documented.

## Constants

- `BARRIER_UPDATE_ANNUALLY`
- `BARRIER_UPDATE_CONTINUOUSLY`
- `BARRIER_UPDATE_DAILY`
- `BARRIER_UPDATE_HOURLY`
- `BARRIER_UPDATE_MONTHLY`
- `BARRIER_UPDATE_QUARTERLY`
- `BARRIER_UPDATE_SEMI_ANNUALLY`
- `BARRIER_UPDATE_WEEKLY`

## Constructors

None documented.

## Methods

### `values`

```java
public static BARRIER_UPDATE_FREQ [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BARRIER_UPDATE_FREQ c : BARRIER_UPDATE_FREQ.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BARRIER_UPDATE_FREQ valueOf(java.lang.String name)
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
public static BARRIER_UPDATE_FREQ fromInt(int id)
```

No description documented.

## Source examples

```java
for (BARRIER_UPDATE_FREQ c : BARRIER_UPDATE_FREQ.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BARRIER_UPDATE_FREQ.html`, `BARRIER_UPDATE_FREQ_1.html`
