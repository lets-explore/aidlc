# REGULATORY_REPORTING_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum REGULATORY_REPORTING_TYPE extends java.lang.Enum< REGULATORY_REPORTING_TYPE >`

No class-level description documented.

## Constants

- `REGULATORY_REPORTING_TYPE_CANADA`
- `REGULATORY_REPORTING_TYPE_DODD_FRANK`
- `REGULATORY_REPORTING_TYPE_EMIR`
- `REGULATORY_REPORTING_TYPE_NONE`
- `REGULATORY_REPORTING_TYPE_SDR`
- `REGULATORY_REPORTING_TYPE_UNKNOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static REGULATORY_REPORTING_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (REGULATORY_REPORTING_TYPE c : REGULATORY_REPORTING_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static REGULATORY_REPORTING_TYPE valueOf(java.lang.String name)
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
public static REGULATORY_REPORTING_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (REGULATORY_REPORTING_TYPE c : REGULATORY_REPORTING_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `REGULATORY_REPORTING_TYPE.html`, `REGULATORY_REPORTING_TYPE_1.html`
