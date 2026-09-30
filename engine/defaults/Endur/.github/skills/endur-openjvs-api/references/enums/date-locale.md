# DATE_LOCALE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DATE_LOCALE extends java.lang.Enum< DATE_LOCALE >`

No class-level description documented.

## Constants

- `DATE_LOCALE_ASIA`
- `DATE_LOCALE_DEFAULT`
- `DATE_LOCALE_EUROPE`
- `DATE_LOCALE_US`

## Constructors

None documented.

## Methods

### `values`

```java
public static DATE_LOCALE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DATE_LOCALE c : DATE_LOCALE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DATE_LOCALE valueOf(java.lang.String name)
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
public static DATE_LOCALE fromInt(int id)
```

No description documented.

## Source examples

```java
for (DATE_LOCALE c : DATE_LOCALE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DATE_LOCALE.html`, `DATE_LOCALE_1.html`
