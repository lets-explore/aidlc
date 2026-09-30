# BMO_ENUMERATION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BMO_ENUMERATION extends java.lang.Enum< BMO_ENUMERATION >`

No class-level description documented.

## Constants

- `BMO_BID`
- `BMO_MID`
- `BMO_OFFER`
- `DEFAULT_BMO`
- `NUM_BMO`

## Constructors

None documented.

## Methods

### `values`

```java
public static BMO_ENUMERATION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BMO_ENUMERATION c : BMO_ENUMERATION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BMO_ENUMERATION valueOf(java.lang.String name)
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
public static BMO_ENUMERATION fromInt(int id)
```

No description documented.

## Source examples

```java
for (BMO_ENUMERATION c : BMO_ENUMERATION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BMO_ENUMERATION.html`, `BMO_ENUMERATION_1.html`
