# TIME_CLASSIFICATION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TIME_CLASSIFICATION extends java.lang.Enum< TIME_CLASSIFICATION >`

No class-level description documented.

## Constants

- `TIME_CLASSIFICATION_ATF`
- `TIME_CLASSIFICATION_BLANK`
- `TIME_CLASSIFICATION_FAILED`
- `TIME_CLASSIFICATION_LATE`
- `TIME_CLASSIFICATION_ONTIME`

## Constructors

None documented.

## Methods

### `values`

```java
public static TIME_CLASSIFICATION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TIME_CLASSIFICATION c : TIME_CLASSIFICATION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TIME_CLASSIFICATION valueOf(java.lang.String name)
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
public static TIME_CLASSIFICATION fromInt(int id)
```

No description documented.

## Source examples

```java
for (TIME_CLASSIFICATION c : TIME_CLASSIFICATION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TIME_CLASSIFICATION.html`, `TIME_CLASSIFICATION_1.html`
