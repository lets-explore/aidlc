# CREDIT_CLASSIFICATION_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CREDIT_CLASSIFICATION_ENUM extends java.lang.Enum< CREDIT_CLASSIFICATION_ENUM >`

No class-level description documented.

## Constants

- `CREDIT_CLASSIFICATION_DEFAULT`
- `CREDIT_CLASSIFICATION_EQUITY`
- `CREDIT_CLASSIFICATION_JRSUBUT2`
- `CREDIT_CLASSIFICATION_LIEN1`
- `CREDIT_CLASSIFICATION_LIEN2`
- `CREDIT_CLASSIFICATION_LIEN3`
- `CREDIT_CLASSIFICATION_MEZZ`
- `CREDIT_CLASSIFICATION_NUM_SYSTEM_VALUES`
- `CREDIT_CLASSIFICATION_OTHER`
- `CREDIT_CLASSIFICATION_PREFT1`
- `CREDIT_CLASSIFICATION_SECDOM`
- `CREDIT_CLASSIFICATION_SENIOR`
- `CREDIT_CLASSIFICATION_SNRFOR`
- `CREDIT_CLASSIFICATION_SUBLT2`
- `CREDIT_CLASSIFICATION_SUBORDINATED`

## Constructors

None documented.

## Methods

### `values`

```java
public static CREDIT_CLASSIFICATION_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CREDIT_CLASSIFICATION_ENUM c : CREDIT_CLASSIFICATION_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CREDIT_CLASSIFICATION_ENUM valueOf(java.lang.String name)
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
public static CREDIT_CLASSIFICATION_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (CREDIT_CLASSIFICATION_ENUM c : CREDIT_CLASSIFICATION_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CREDIT_CLASSIFICATION_ENUM.html`, `CREDIT_CLASSIFICATION_ENUM_1.html`
