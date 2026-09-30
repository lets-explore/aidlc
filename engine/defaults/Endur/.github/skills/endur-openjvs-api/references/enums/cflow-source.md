# CFLOW_SOURCE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CFLOW_SOURCE extends java.lang.Enum< CFLOW_SOURCE >`

No class-level description documented.

## Constants

- `CFLOW_SOURCE_BUYOUT`
- `CFLOW_SOURCE_CALL`
- `CFLOW_SOURCE_CORP_ACTION`
- `CFLOW_SOURCE_CREDIT_DEFAULT`
- `CFLOW_SOURCE_DEAL`
- `CFLOW_SOURCE_NONE`
- `CFLOW_SOURCE_OPTION_EXERCISE`
- `CFLOW_SOURCE_PROJECTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static CFLOW_SOURCE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CFLOW_SOURCE c : CFLOW_SOURCE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CFLOW_SOURCE valueOf(java.lang.String name)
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
public static CFLOW_SOURCE fromInt(int id)
```

No description documented.

## Source examples

```java
for (CFLOW_SOURCE c : CFLOW_SOURCE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CFLOW_SOURCE.html`, `CFLOW_SOURCE_1.html`
