package com.ayearinbooks.entity;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "users", schema = "auth")
public class User {

    @Id
    @Column(name = "id")
    private UUID id;

    @Column(name = "email")
    private String email;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "raw_user_meta_data", columnDefinition = "jsonb")
    private Map<String, Object> rawUserMetaData;

    public UUID getId() {
        return id;
    }

    public String getEmail() {
        return email;
    }

    public Map<String, Object> getRawUserMetaData() {
        return rawUserMetaData;
    }

    @Transient
    public String getDisplayName() {
        if (rawUserMetaData == null) {
            return null;
        }

        Object displayName = rawUserMetaData.get("display_name");

        return displayName instanceof String
            ? (String) displayName
            : null;
    }

    public void setDisplayName(String displayName) {
        if (this.rawUserMetaData == null) {
            this.rawUserMetaData = new HashMap<>();
        } else {
            this.rawUserMetaData = new HashMap<>(this.rawUserMetaData);
        }

        this.rawUserMetaData.put("display_name", displayName);
    }
}
