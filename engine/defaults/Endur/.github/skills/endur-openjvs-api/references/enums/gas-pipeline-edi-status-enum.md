# GAS_PIPELINE_EDI_STATUS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum GAS_PIPELINE_EDI_STATUS_ENUM extends java.lang.Enum< GAS_PIPELINE_EDI_STATUS_ENUM >`

No class-level description documented.

## Constants

- `GAS_PIPELINE_EDI_STATUS_ACCEPTED`
- `GAS_PIPELINE_EDI_STATUS_ACCEPTED_WITH_WARNING`
- `GAS_PIPELINE_EDI_STATUS_INVALID_FOR_EDI`
- `GAS_PIPELINE_EDI_STATUS_NONE`
- `GAS_PIPELINE_EDI_STATUS_NOT_STAGED`
- `GAS_PIPELINE_EDI_STATUS_QUICK_RESPONSE_TIMEOUT`
- `GAS_PIPELINE_EDI_STATUS_REJECTED`
- `GAS_PIPELINE_EDI_STATUS_STAGED`
- `GAS_PIPELINE_EDI_STATUS_STAGING_FAILED`
- `GAS_PIPELINE_EDI_STATUS_SUBMISSION_FAILED_ENDUR`
- `GAS_PIPELINE_EDI_STATUS_SUBMISSION_FAILED_ESG`
- `GAS_PIPELINE_EDI_STATUS_SUBMISSION_FAILED_HUB`
- `GAS_PIPELINE_EDI_STATUS_SUBMISSION_FAILED_NATGASHUB`
- `GAS_PIPELINE_EDI_STATUS_SUBMITTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static GAS_PIPELINE_EDI_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (GAS_PIPELINE_EDI_STATUS_ENUM c : GAS_PIPELINE_EDI_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static GAS_PIPELINE_EDI_STATUS_ENUM valueOf(java.lang.String name)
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
public static GAS_PIPELINE_EDI_STATUS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (GAS_PIPELINE_EDI_STATUS_ENUM c : GAS_PIPELINE_EDI_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `GAS_PIPELINE_EDI_STATUS_ENUM.html`, `GAS_PIPELINE_EDI_STATUS_ENUM_1.html`
